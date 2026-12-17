import { peerMessageService } from "@/shared/lib/openorbit-client/peer/peer.message";
import { OPEN_ORBIT_CONSTANT } from "@/shared/lib/openorbit-client/openorbit.constant";
import { pairKeyStorageService } from "@/shared/services/pairKeyStorage.service";
import { toHex } from "@/shared/utils/bytes.util";
import type { InterfaceStoredPeer } from "@/features/peers/types/storedPeer.type";
import type { InterfaceStoredMessage } from "@/features/conversations/types/storedMessage.type";
import { buildConversationId } from "../utils/conversation.util";
import { conversationService } from "./conversation.service";
import { messageCryptoService } from "./messageCrypto.service";
import { LoggerService } from "@/shared/services/logger.service";
import { ConfigurationError, NotFoundError, ValidationError } from "@/shared/errors";

const LOCAL_PEER_PAIR_KEY_STORAGE_NAME = "peerPairKey";

export interface InterfaceSendConversationMessageInput {
  peer: InterfaceStoredPeer;
  content: string;
}

class ConversationMessageService {
  private readonly logger = new LoggerService("ConversationMessageService");
  public getLocalPublicKeyHex(): string | null {
    const pairKey = pairKeyStorageService.get(LOCAL_PEER_PAIR_KEY_STORAGE_NAME);

    if (pairKey === null) {
      return null;
    }

    return toHex(pairKey.publicKey);
  }

  public getConversationIdForPeer(peerPublicKey: string): string {
    const localPublicKey = this.getLocalPublicKeyHex();

    if (localPublicKey === null) {
      throw new ConfigurationError("Local peer key pair is not configured.");
    }

    return buildConversationId(localPublicKey, peerPublicKey);
  }

  public async sendMessage(input: InterfaceSendConversationMessageInput): Promise<InterfaceStoredMessage> {
    const localPublicKey = this.getLocalPublicKeyHex();

    if (localPublicKey === null) {
      throw new ConfigurationError("Local peer key pair is not configured.");
    }

    const peerPublicKey = input.peer.publicKey.trim();
    const symmetricKey = input.peer.symmetricKey?.trim();
    const signaturePrivateKey = input.peer.localSignaturePrivateKey?.trim();

    if (peerPublicKey.length === 0) {
      throw new ValidationError("Peer public key must not be empty.");
    }

    if (symmetricKey === undefined || symmetricKey.length === 0) {
      throw new ConfigurationError("Peer symmetric key is missing. A new handshake is required.");
    }

    if (signaturePrivateKey === undefined || signaturePrivateKey.length === 0) {
      throw new ConfigurationError("Local signature key is missing. A new handshake is required.");
    }

    const conversationId = buildConversationId(localPublicKey, peerPublicKey);
    const conversationMessages = await conversationService.getConversationMessages(conversationId);
    const parentHash = this.resolveParentHash(conversationMessages, localPublicKey);

    const message = await conversationService.createOutgoingMessage({
      conversationId,
      parentHash,
      author: localPublicKey,
      content: input.content,
      symmetricKey,
      signaturePrivateKey,
    });

    try {
      this.logger.debug("Enviando mensagem de conversa.", { messageId: message.id, conversationId });
      await peerMessageService.send<InterfaceStoredMessage>({
        to: peerPublicKey,
        messageId: message.id,
        content: {
          event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CHAT_MESSAGE,
          payload: message,
        },
      });

      const sentMessage = await conversationService.updateMessageStatus(message, "sent");
      this.logger.success("Mensagem de conversa enviada.", { messageId: message.id, conversationId });
      return sentMessage;
    } catch (error) {
      this.logger.error("Falha ao enviar mensagem de conversa.", { messageId: message.id, conversationId, error });
      await conversationService.updateMessageStatus(message, "failed");
      throw error;
    }
  }

  public async receiveMessage(rawMessage: unknown, fromPeerPublicKey: string, symmetricKey: string, remoteSignaturePublicKey: string): Promise<InterfaceStoredMessage> {
    const localPublicKey = this.getLocalPublicKeyHex();

    if (localPublicKey === null) {
      throw new ConfigurationError("Local peer key pair is not configured.");
    }

    const expectedConversationId = buildConversationId(localPublicKey, fromPeerPublicKey);

    return conversationService.receiveIncomingMessage({
      rawMessage,
      expectedConversationId,
      symmetricKey,
      remoteSignaturePublicKey,
    });
  }

  public async retrySendMessage(message: InterfaceStoredMessage, peer: InterfaceStoredPeer): Promise<InterfaceStoredMessage> {
    const localPublicKey = this.getLocalPublicKeyHex();

    if (localPublicKey === null) {
      throw new ConfigurationError("Local peer key pair is not configured.");
    }

    if (message.author !== localPublicKey) {
      throw new ValidationError("Only local messages can be retried.");
    }

    if (message.status !== "failed") {
      throw new ValidationError("Only failed messages can be retried.");
    }

    const pendingMessage = await conversationService.updateMessageStatus(message, "pending");

    try {
      this.logger.debug("Reenviando mensagem de conversa.", { messageId: pendingMessage.id, conversationId: pendingMessage.conversationId });
      await peerMessageService.send<InterfaceStoredMessage>({
        to: peer.publicKey,
        messageId: pendingMessage.id,
        content: {
          event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CHAT_MESSAGE,
          payload: pendingMessage,
        },
      });

      const sentMessage = await conversationService.updateMessageStatus(pendingMessage, "sent");
      this.logger.success("Mensagem de conversa reenviada.", { messageId: pendingMessage.id, conversationId: pendingMessage.conversationId });
      return sentMessage;
    } catch (error) {
      this.logger.error("Falha ao reenviar mensagem de conversa.", { messageId: pendingMessage.id, conversationId: pendingMessage.conversationId, error });
      await conversationService.updateMessageStatus(pendingMessage, "failed");
      throw error;
    }
  }

  public async decryptMessageContent(message: InterfaceStoredMessage, symmetricKey: string): Promise<string> {
    return messageCryptoService.decryptContent(message.content, symmetricKey);
  }

  private resolveParentHash(conversationMessages: InterfaceStoredMessage[], localPublicKey: string): string | null {
    if (conversationMessages.length === 0) {
      return null;
    }

    const canonicalBranch = conversationService.getCanonicalBranch(conversationMessages);
    const lastCanonicalMessage = canonicalBranch[canonicalBranch.length - 1];

    if (lastCanonicalMessage === undefined) {
      return null;
    }

    // The spec requires the author's depth to always increase. Attaching to the canonical
    // branch head is the default choice; it also satisfies the per-author max-depth rule
    // when the canonical head is at or beyond the author's current maximum.
    const localMaxDepth = conversationMessages
      .filter((message) => message.author === localPublicKey)
      .reduce<number | null>((maxDepth, message) => {
        if (maxDepth === null || message.depth > maxDepth) {
          return message.depth;
        }

        return maxDepth;
      }, null);

    if (localMaxDepth !== null && lastCanonicalMessage.depth <= localMaxDepth) {
      // Fallback: attach to the latest message in the conversation by depth/order that still
      // allows this author to produce a depth greater than their current maximum.
      const orderedMessages = [...conversationMessages].toSorted((left, right) => {
        if (left.depth !== right.depth) {
          return right.depth - left.depth;
        }

        if (left.receivedAt !== right.receivedAt) {
          return right.receivedAt.localeCompare(left.receivedAt);
        }

        return right.hash.localeCompare(left.hash);
      });

      const candidate = orderedMessages.find((message) => message.depth >= localMaxDepth);

      if (candidate === undefined) {
        throw new NotFoundError("No valid parent message was found for the local author depth constraint.");
      }

      return candidate.hash;
    }

    return lastCanonicalMessage.hash;
  }
}

export const conversationMessageService = new ConversationMessageService();
