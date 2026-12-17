import { peerMessageService } from "@/shared/lib/openorbit-client/peer/peer.message";
import { OPEN_ORBIT_CONSTANT } from "@/shared/lib/openorbit-client/openorbit.constant";
import type { InterfaceStoredMessage } from "@/features/conversations/types/storedMessage.type";
import { conversationService, MissingParentMessageError } from "./conversation.service";
import { AlreadyExistsError } from "@/shared/errors";
import { LoggerService } from "@/shared/services/logger.service";
import { CONVERSATION_CONSTANT } from "@/features/conversations/constants/conversation.constant";

interface InterfacePendingOrphanMessage {
  message: InterfaceStoredMessage;
  fromPeerPublicKey: string;
  symmetricKey: string;
  remoteSignaturePublicKey: string;
  requestedAt: number;
}

interface InterfaceMessageSyncRequestPayload {
  conversationId: string;
  hash: string;
}

interface InterfaceMessageSyncResponsePayload {
  conversationId: string;
  hash: string;
  message: InterfaceStoredMessage | null;
}

class ConversationSyncService {
  private readonly logger = new LoggerService("ConversationSyncService");
  private readonly pendingOrphans = new Map<string, InterfacePendingOrphanMessage>();
  private readonly requestedHashes = new Map<string, number>();

  public async handleIncomingMessage(input: {
    rawMessage: unknown;
    fromPeerPublicKey: string;
    expectedConversationId: string;
    symmetricKey: string;
    remoteSignaturePublicKey: string;
  }): Promise<InterfaceStoredMessage[]> {
    const message = conversationService.parseIncomingMessage(input.rawMessage, input.expectedConversationId);

    const existingMessage = await conversationService.getMessageByHash(message.conversationId, message.hash);
    if (existingMessage !== undefined) {
      return [];
    }

    const validation = await conversationService.validateIncomingMessageForSync(
      message,
      input.expectedConversationId,
      input.symmetricKey,
      input.remoteSignaturePublicKey,
    );

    if (validation.missingParentHash !== null) {
      this.enqueueOrphan({
        message,
        fromPeerPublicKey: input.fromPeerPublicKey,
        symmetricKey: input.symmetricKey,
        remoteSignaturePublicKey: input.remoteSignaturePublicKey,
      });

      await this.requestMissingMessage(input.fromPeerPublicKey, message.conversationId, validation.missingParentHash);
      return [];
    }

    const storedMessage = await this.storeMessage(message);
    if (storedMessage === null) {
      return [];
    }

    const unlockedMessages = await this.processPendingOrphans(storedMessage.conversationId, storedMessage.hash);
    return [storedMessage, ...unlockedMessages];
  }

  public async handleSyncRequest(fromPeerPublicKey: string, payload: unknown): Promise<void> {
    const request = this.parseSyncRequestPayload(payload);
    if (request === null) return;

    const isParticipant = request.conversationId.split(":").includes(fromPeerPublicKey);
    if (!isParticipant) return;

    const message = await conversationService.getMessageByHash(request.conversationId, request.hash);

    await peerMessageService.send<InterfaceMessageSyncResponsePayload>({
      to: fromPeerPublicKey,
      content: {
        event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CHAT_MESSAGE_SYNC_RESPONSE,
        payload: {
          conversationId: request.conversationId,
          hash: request.hash,
          message: message ?? null,
        },
      },
    });
  }

  public async handleSyncResponse(input: {
    fromPeerPublicKey: string;
    payload: unknown;
    expectedConversationId: string;
    symmetricKey: string;
    remoteSignaturePublicKey: string;
  }): Promise<InterfaceStoredMessage[]> {
    const response = this.parseSyncResponsePayload(input.payload);
    if (response === null || response.message === null) {
      return [];
    }

    if (response.conversationId !== input.expectedConversationId) {
      return [];
    }

    return this.handleIncomingMessage({
      rawMessage: response.message,
      fromPeerPublicKey: input.fromPeerPublicKey,
      expectedConversationId: input.expectedConversationId,
      symmetricKey: input.symmetricKey,
      remoteSignaturePublicKey: input.remoteSignaturePublicKey,
    });
  }

  private enqueueOrphan(input: Omit<InterfacePendingOrphanMessage, "requestedAt">): void {
    const key = this.getOrphanKey(input.message.conversationId, input.message.hash);

    if (this.pendingOrphans.has(key)) {
      return;
    }

    if (this.pendingOrphans.size >= CONVERSATION_CONSTANT.MAX_PENDING_ORPHANS) {
      const oldestKey = this.pendingOrphans.keys().next().value;
      if (oldestKey !== undefined) {
        this.pendingOrphans.delete(oldestKey);
      }
    }

    this.pendingOrphans.set(key, {
      ...input,
      requestedAt: Date.now(),
    });
  }

  private async processPendingOrphans(conversationId: string, parentHash: string): Promise<InterfaceStoredMessage[]> {
    const pending = [...this.pendingOrphans.values()].filter(
      (item) => item.message.conversationId === conversationId && item.message.parentHash === parentHash,
    );

    const storedMessages: InterfaceStoredMessage[] = [];

    for (const item of pending) {
      const key = this.getOrphanKey(item.message.conversationId, item.message.hash);
      this.pendingOrphans.delete(key);

      try {
        const storedMessage = await this.storeMessage(item.message);

        if (storedMessage === null) {
          continue;
        }

        storedMessages.push(storedMessage);
        const unlocked = await this.processPendingOrphans(storedMessage.conversationId, storedMessage.hash);
        storedMessages.push(...unlocked);
      } catch (error) {
        if (error instanceof MissingParentMessageError) {
          this.enqueueOrphan({
            message: item.message,
            fromPeerPublicKey: item.fromPeerPublicKey,
            symmetricKey: item.symmetricKey,
            remoteSignaturePublicKey: item.remoteSignaturePublicKey,
          });
          await this.requestMissingMessage(item.fromPeerPublicKey, item.message.conversationId, error.parentHash);
          continue;
        }

        this.logger.warn("Falha ao processar mensagem órfã pendente.", {
          conversationId: item.message.conversationId,
          hash: item.message.hash,
          error,
        });
      }
    }

    return storedMessages;
  }

  private async storeMessage(message: InterfaceStoredMessage): Promise<InterfaceStoredMessage | null> {
    const existingMessage = await conversationService.getMessageByHash(message.conversationId, message.hash);
    if (existingMessage !== undefined) {
      return null;
    }

    try {
      return await conversationService.storeValidatedIncomingMessage(message);
    } catch (error) {
      if (error instanceof MissingParentMessageError) {
        throw error;
      }

      // Duplicate by id/hash can happen in races; treat as non-fatal.
      if (error instanceof AlreadyExistsError) {
        return null;
      }

      throw error;
    }
  }

  private async requestMissingMessage(fromPeerPublicKey: string, conversationId: string, hash: string): Promise<void> {
    const key = this.getRequestedHashKey(fromPeerPublicKey, conversationId, hash);
    const now = Date.now();
    const lastRequestAt = this.requestedHashes.get(key);

    if (lastRequestAt !== undefined && now - lastRequestAt < CONVERSATION_CONSTANT.SYNC_REQUEST_COOLDOWN_MS) {
      return;
    }

    this.requestedHashes.set(key, now);

    try {
      await peerMessageService.send<InterfaceMessageSyncRequestPayload>({
        to: fromPeerPublicKey,
        content: {
          event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CHAT_MESSAGE_SYNC_REQUEST,
          payload: {
            conversationId,
            hash,
          },
        },
      });
    } catch (error) {
      this.logger.warn("Falha ao solicitar mensagem pai ausente.", {
        fromPeerPublicKey,
        conversationId,
        hash,
        error,
      });
    }
  }

  private parseSyncRequestPayload(payload: unknown): InterfaceMessageSyncRequestPayload | null {
    if (payload === null || typeof payload !== "object" || Array.isArray(payload)) {
      return null;
    }

    const value = payload as Record<string, unknown>;

    if (typeof value.conversationId !== "string" || typeof value.hash !== "string") {
      return null;
    }

    const conversationId = value.conversationId.trim();
    const hash = value.hash.trim();

    if (conversationId.length === 0 || hash.length === 0) {
      return null;
    }

    return { conversationId, hash };
  }

  private parseSyncResponsePayload(payload: unknown): InterfaceMessageSyncResponsePayload | null {
    if (payload === null || typeof payload !== "object" || Array.isArray(payload)) {
      return null;
    }

    const value = payload as Record<string, unknown>;

    if (typeof value.conversationId !== "string" || typeof value.hash !== "string") {
      return null;
    }

    const conversationId = value.conversationId.trim();
    const hash = value.hash.trim();

    if (conversationId.length === 0 || hash.length === 0) {
      return null;
    }

    if (value.message === null) {
      return { conversationId, hash, message: null };
    }

    if (typeof value.message !== "object" || Array.isArray(value.message)) {
      return null;
    }

    return {
      conversationId,
      hash,
      message: value.message as InterfaceStoredMessage,
    };
  }

  private getOrphanKey(conversationId: string, hash: string): string {
    return `${conversationId}::${hash}`;
  }

  private getRequestedHashKey(peerPublicKey: string, conversationId: string, hash: string): string {
    return `${peerPublicKey}::${conversationId}::${hash}`;
  }
}

export const conversationSyncService = new ConversationSyncService();
