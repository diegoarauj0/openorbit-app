import type { InterfaceStoredMessage } from "@/features/conversations/types/storedMessage.type";
import { AlreadyExistsError, OpenOrbitError, ValidationError } from "@/shared/errors";
import { messageSignatureService } from "./messageSignature.service";
import { messageStorageService } from "./messageStorage.service";
import { messageCryptoService } from "./messageCrypto.service";
import * as util from "../utils/conversation.util";

const {
  buildMessageHashPayload,
  generateMessageHash,
  getConversationParticipants,
  getMaxDepthForAuthor,
  isConversationParticipant,
  isValidSha256Hex,
  isValidUuid,
  sortStoredMessages,
} = util;

export interface InterfaceCreateOutgoingMessageInput {
  conversationId: string;
  parentHash: string | null;
  author: string;
  content: string;
  symmetricKey: string;
  signaturePrivateKey: string;
}

export interface InterfaceReceiveIncomingMessageInput {
  rawMessage: unknown;
  expectedConversationId: string;
  symmetricKey: string;
  remoteSignaturePublicKey: string;
}

export class MissingParentMessageError extends OpenOrbitError {
  public readonly parentHash: string;
  public readonly conversationId: string;

  constructor(conversationId: string, parentHash: string) {
    super(`Parent message "${parentHash}" was not found.`);
    this.conversationId = conversationId;
    this.parentHash = parentHash;
  }
}

class ConversationService {
  public async createOutgoingMessage(input: InterfaceCreateOutgoingMessageInput): Promise<InterfaceStoredMessage> {
    const conversationId = input.conversationId.trim();
    const author = input.author.trim();
    const content = input.content;
    const parentHash = input.parentHash?.trim() ?? null;
    const symmetricKey = input.symmetricKey.trim();
    const signaturePrivateKey = input.signaturePrivateKey.trim();

    if (conversationId.length === 0) {
      throw new ValidationError("Conversation id must not be empty.");
    }

    if (author.length === 0) {
      throw new ValidationError("Author must not be empty.");
    }

    if (!isConversationParticipant(conversationId, author)) {
      throw new ValidationError("Author does not belong to the conversation.");
    }

    if (typeof content !== "string" || content.trim().length === 0) {
      throw new ValidationError("Message content must not be empty.");
    }

    if (parentHash !== null && parentHash.length === 0) {
      throw new ValidationError("Parent hash must not be empty when provided.");
    }

    if (signaturePrivateKey.length === 0) {
      throw new ValidationError("Local signature private key is missing.");
    }

    const conversationMessages = await messageStorageService.getByConversationId(conversationId);
    const depth = this.resolveDepthForNewMessage(conversationMessages, {
      conversationId,
      author,
      parentHash,
    });

    const id = crypto.randomUUID();
    const receivedAt = new Date().toISOString();
    const encryptedContent = await messageCryptoService.encryptContent(content, symmetricKey);
    const hash = await generateMessageHash({
      id,
      conversationId,
      parentHash,
      author,
      content: encryptedContent,
      depth,
      receivedAt,
    });
    const signature = await messageSignatureService.sign(hash, signaturePrivateKey);

    const message: InterfaceStoredMessage = {
      id,
      conversationId,
      parentHash,
      receivedAt,
      content: encryptedContent,
      depth,
      author,
      hash,
      signature,
      status: "pending",
    };

    await this.assertMessageIsValidForConversation(
      message,
      conversationId,
      getConversationParticipants(conversationId),
      {
        requireParent: true,
      },
    );

    return messageStorageService.add(message);
  }

  public async receiveIncomingMessage(input: InterfaceReceiveIncomingMessageInput): Promise<InterfaceStoredMessage> {
    const normalizedExpectedConversationId = input.expectedConversationId.trim();
    const participants = getConversationParticipants(normalizedExpectedConversationId);

    if (participants === null) {
      throw new ValidationError("Expected conversation id is invalid.");
    }

    const message = this.normalizeIncomingMessage(input.rawMessage);

    if (message.conversationId !== normalizedExpectedConversationId) {
      throw new ValidationError(
        `Message conversationId does not match expected conversation "${normalizedExpectedConversationId}".`,
      );
    }

    await this.assertMessageIsValidForConversation(message, normalizedExpectedConversationId, participants, {
      requireParent: true,
    });

    await this.assertMessageSignatureAndDecryptable(message, input.symmetricKey, input.remoteSignaturePublicKey);

    return messageStorageService.add(message);
  }

  public parseIncomingMessage(rawMessage: unknown, expectedConversationId: string): InterfaceStoredMessage {
    const normalizedExpectedConversationId = expectedConversationId.trim();
    const participants = getConversationParticipants(normalizedExpectedConversationId);

    if (participants === null) {
      throw new ValidationError("Expected conversation id is invalid.");
    }

    const message = this.normalizeIncomingMessage(rawMessage);

    if (message.conversationId !== normalizedExpectedConversationId) {
      throw new ValidationError(
        `Message conversationId does not match expected conversation "${normalizedExpectedConversationId}".`,
      );
    }

    if (!participants.includes(message.author)) {
      throw new ValidationError("Message author is not a participant of the conversation.");
    }

    return message;
  }

  public async validateIncomingMessageForSync(
    message: InterfaceStoredMessage,
    expectedConversationId: string,
    symmetricKey: string,
    remoteSignaturePublicKey: string,
  ): Promise<{ missingParentHash: string | null }> {
    const participants = getConversationParticipants(expectedConversationId);

    if (participants === null) {
      throw new ValidationError("Expected conversation id is invalid.");
    }

    await this.assertMessageIsValidForConversation(message, expectedConversationId, participants, {
      requireParent: false,
    });

    await this.assertMessageSignatureAndDecryptable(message, symmetricKey, remoteSignaturePublicKey);

    if (message.parentHash === null) {
      return { missingParentHash: null };
    }

    const parentMessage = await messageStorageService.findByHash(message.conversationId, message.parentHash);

    if (parentMessage === undefined) {
      return { missingParentHash: message.parentHash };
    }

    if (message.depth !== parentMessage.depth + 1) {
      throw new ValidationError("Message depth must be exactly parent depth + 1.");
    }

    return { missingParentHash: null };
  }

  public async storeValidatedIncomingMessage(message: InterfaceStoredMessage): Promise<InterfaceStoredMessage> {
    const normalizedMessage: InterfaceStoredMessage = {
      ...message,
      status: "received",
    };
    const participants = getConversationParticipants(normalizedMessage.conversationId);
    await this.assertMessageIsValidForConversation(normalizedMessage, normalizedMessage.conversationId, participants, {
      requireParent: true,
    });

    return messageStorageService.add(normalizedMessage);
  }

  public async getMessageByHash(conversationId: string, hash: string): Promise<InterfaceStoredMessage | undefined> {
    return messageStorageService.findByHash(conversationId, hash);
  }

  public async updateMessageStatus(
    message: InterfaceStoredMessage,
    status: InterfaceStoredMessage["status"],
  ): Promise<InterfaceStoredMessage> {
    return messageStorageService.update({
      ...message,
      status,
    });
  }

  public async getConversationMessages(conversationId: string): Promise<InterfaceStoredMessage[]> {
    return messageStorageService.getByConversationId(conversationId);
  }

  public async deleteConversationData(conversationId: string): Promise<number> {
    return messageStorageService.removeByConversationId(conversationId);
  }

  public getCanonicalBranch(messages: readonly InterfaceStoredMessage[]): InterfaceStoredMessage[] {
    if (messages.length === 0) {
      return [];
    }

    const sortedMessages = sortStoredMessages(messages);
    const messagesByHash = new Map<string, InterfaceStoredMessage>();
    const childrenByParentHash = new Map<string, InterfaceStoredMessage[]>();
    const roots: InterfaceStoredMessage[] = [];

    for (const message of sortedMessages) {
      messagesByHash.set(message.hash, message);

      if (message.parentHash === null) {
        roots.push(message);
        continue;
      }

      const children = childrenByParentHash.get(message.parentHash) ?? [];
      children.push(message);
      childrenByParentHash.set(message.parentHash, children);
    }

    const descendantCountCache = new Map<string, number>();

    const getDescendantCount = (messageHash: string): number => {
      const cachedCount = descendantCountCache.get(messageHash);

      if (cachedCount !== undefined) {
        return cachedCount;
      }

      const children = childrenByParentHash.get(messageHash) ?? [];
      let count = 0;

      for (const child of children) {
        count += 1 + getDescendantCount(child.hash);
      }

      descendantCountCache.set(messageHash, count);
      return count;
    };

    const compareByCanonicalRule = (left: InterfaceStoredMessage, right: InterfaceStoredMessage): number => {
      const descendantCountDifference = getDescendantCount(right.hash) - getDescendantCount(left.hash);

      if (descendantCountDifference !== 0) {
        return descendantCountDifference;
      }

      if (left.hash === right.hash) {
        return 0;
      }

      return BigInt(`0x${left.hash}`) < BigInt(`0x${right.hash}`) ? -1 : 1;
    };

    const orderedRoots = [...roots].toSorted(compareByCanonicalRule);
    const root = orderedRoots[0];

    if (root === undefined) {
      return [];
    }

    const canonicalBranch: InterfaceStoredMessage[] = [root];
    let currentMessage = root;

    while (true) {
      const children = [...(childrenByParentHash.get(currentMessage.hash) ?? [])].toSorted(compareByCanonicalRule);
      const nextMessage = children[0];

      if (nextMessage === undefined) {
        break;
      }

      canonicalBranch.push(nextMessage);
      currentMessage = nextMessage;
    }

    return canonicalBranch;
  }

  private resolveDepthForNewMessage(
    conversationMessages: InterfaceStoredMessage[],
    input: { conversationId: string; author: string; parentHash: string | null },
  ): number {
    let depth = 0;

    if (conversationMessages.length === 0) {
      if (input.parentHash !== null) {
        throw new ValidationError("The first message in a conversation must have parentHash set to null.");
      }
    } else {
      if (input.parentHash === null) {
        throw new ValidationError("Only the first message in a conversation can have parentHash set to null.");
      }

      const parentMessage = conversationMessages.find((message) => message.hash === input.parentHash);

      if (parentMessage === undefined) {
        throw new ValidationError(
          `Parent message "${input.parentHash}" was not found in conversation "${input.conversationId}".`,
        );
      }

      depth = parentMessage.depth + 1;
    }

    const maxAuthorDepth = getMaxDepthForAuthor(conversationMessages, input.author);

    if (maxAuthorDepth !== null && depth <= maxAuthorDepth) {
      throw new ValidationError(
        `Message depth must increase. Author "${input.author}" already has depth ${maxAuthorDepth} in conversation "${input.conversationId}", so the new depth must be greater than ${maxAuthorDepth}.`,
      );
    }

    return depth;
  }

  private async assertMessageSignatureAndDecryptable(
    message: InterfaceStoredMessage,
    symmetricKey: string,
    remoteSignaturePublicKey: string,
  ): Promise<void> {
    const isSignatureValid = await messageSignatureService.verify(
      message.hash,
      message.signature,
      remoteSignaturePublicKey,
    );

    if (!isSignatureValid) {
      throw new ValidationError("Message signature is invalid.");
    }

    // Ensures the payload is decryptable with the shared symmetric key.
    await messageCryptoService.decryptContent(message.content, symmetricKey);
  }

  private async assertMessageIsValidForConversation(
    message: InterfaceStoredMessage,
    expectedConversationId: string,
    participants: [string, string] | null,
    options: { requireParent: boolean },
  ): Promise<void> {
    if (participants === null) {
      throw new ValidationError("Conversation participants are invalid.");
    }

    if (message.conversationId !== expectedConversationId) {
      throw new ValidationError("Message conversationId does not match the expected conversation.");
    }

    if (!participants.includes(message.author)) {
      throw new ValidationError("Message author is not a participant of the conversation.");
    }

    if (!isValidUuid(message.id)) {
      throw new ValidationError("Message id must be a valid UUID.");
    }

    if (!isValidSha256Hex(message.hash)) {
      throw new ValidationError("Message hash must be a valid SHA-256 hex string.");
    }

    if (message.parentHash !== null && !isValidSha256Hex(message.parentHash)) {
      throw new ValidationError("Message parentHash must be a valid SHA-256 hex string when provided.");
    }

    if (!Number.isInteger(message.depth) || message.depth < 0) {
      throw new ValidationError("Message depth must be a non-negative integer.");
    }

    if (message.parentHash === null && message.depth !== 0) {
      throw new ValidationError("A root message must have depth 0.");
    }

    if (message.parentHash !== null && message.depth < 1) {
      throw new ValidationError("A non-root message must have depth greater than 0.");
    }

    if (typeof message.content !== "string" || message.content.length === 0) {
      throw new ValidationError("Message content must not be empty.");
    }

    if (typeof message.signature !== "string" || message.signature.trim().length === 0) {
      throw new ValidationError("Message signature must not be empty.");
    }

    const receivedAtDate = new Date(message.receivedAt);

    if (Number.isNaN(receivedAtDate.getTime())) {
      throw new ValidationError("Message receivedAt must be a valid ISO date string.");
    }

    const existingMessage = await messageStorageService.get(message.id);

    if (existingMessage !== undefined) {
      throw new AlreadyExistsError(`Message "${message.id}" already exists.`);
    }

    const existingHashMessage = await messageStorageService.findByHash(message.conversationId, message.hash);

    if (existingHashMessage !== undefined) {
      throw new AlreadyExistsError(`Message hash "${message.hash}" already exists in the conversation.`);
    }

    const conversationMessages = await messageStorageService.getByConversationId(message.conversationId);

    if (message.parentHash === null) {
      const hasRoot = conversationMessages.some((conversationMessage) => conversationMessage.parentHash === null);

      if (hasRoot) {
        const existingRoot = conversationMessages.find(
          (conversationMessage) => conversationMessage.parentHash === null,
        );
        if (existingRoot && existingRoot.hash !== message.hash) {
          throw new AlreadyExistsError("Conversation already has a different root message.");
        }
      }
    } else {
      const parentMessage = conversationMessages.find(
        (conversationMessage) => conversationMessage.hash === message.parentHash,
      );

      if (parentMessage === undefined) {
        if (options.requireParent) {
          throw new MissingParentMessageError(message.conversationId, message.parentHash);
        }
      } else if (message.depth !== parentMessage.depth + 1) {
        throw new ValidationError("Message depth must be exactly parent depth + 1.");
      }
    }

    const maxAuthorDepth = getMaxDepthForAuthor(conversationMessages, message.author);

    if (maxAuthorDepth !== null && message.depth <= maxAuthorDepth) {
      throw new ValidationError(
        `Author "${message.author}" already has depth ${maxAuthorDepth} and cannot create depth ${message.depth}.`,
      );
    }

    const expectedHash = await generateMessageHash(
      buildMessageHashPayload({
        id: message.id,
        conversationId: message.conversationId,
        parentHash: message.parentHash,
        author: message.author,
        content: message.content,
        depth: message.depth,
        receivedAt: message.receivedAt,
      }),
    );

    if (expectedHash !== message.hash) {
      throw new ValidationError("Message hash does not match the message payload.");
    }
  }

  private normalizeIncomingMessage(rawMessage: unknown): InterfaceStoredMessage {
    if (rawMessage === null || typeof rawMessage !== "object" || Array.isArray(rawMessage)) {
      throw new ValidationError("Message payload must be an object.");
    }

    const message = rawMessage as Record<string, unknown>;
    const parentHash = message.parentHash;

    if (typeof message.id !== "string") {
      throw new ValidationError("Message id must be a string.");
    }

    if (typeof message.conversationId !== "string") {
      throw new ValidationError("Message conversationId must be a string.");
    }

    if (parentHash !== null && typeof parentHash !== "string") {
      throw new ValidationError("Message parentHash must be a string or null.");
    }

    if (typeof message.receivedAt !== "string") {
      throw new ValidationError("Message receivedAt must be a string.");
    }

    if (typeof message.content !== "string") {
      throw new ValidationError("Message content must be a string.");
    }

    if (typeof message.depth !== "number") {
      throw new ValidationError("Message depth must be a number.");
    }

    if (typeof message.author !== "string") {
      throw new ValidationError("Message author must be a string.");
    }

    if (typeof message.hash !== "string") {
      throw new ValidationError("Message hash must be a string.");
    }

    if (typeof message.signature !== "string") {
      throw new ValidationError("Message signature must be a string.");
    }

    return {
      id: message.id.trim(),
      conversationId: message.conversationId.trim(),
      parentHash: typeof parentHash === "string" ? parentHash.trim() : null,
      receivedAt: message.receivedAt.trim(),
      content: message.content,
      depth: message.depth,
      author: message.author.trim(),
      hash: message.hash.trim(),
      signature: message.signature.trim(),
      status: "received",
    };
  }
}

export const conversationService = new ConversationService();
