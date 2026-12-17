import { getOpenOrbitDatabase, OPEN_ORBIT_DATABASE } from "@/shared/openOrbitDatabase";
import type { InterfaceStoredMessage } from "@/features/conversations/types/storedMessage.type";
import { AlreadyExistsError, NotFoundError, ValidationError } from "@/shared/errors";
import { compareStoredMessages } from "../utils/conversation.util";
import { CONVERSATION_CONSTANT } from "@/features/conversations/constants/conversation.constant";

export interface InterfaceGetConversationMessagesPageInput {
  conversationId: string;
  offset: number;
  limit: number;
}

export interface InterfaceConversationMessagesPage {
  messages: InterfaceStoredMessage[];
  hasMore: boolean;
  nextOffset: number | null;
}

class MessageStorageService {
  public async get(messageId: string): Promise<InterfaceStoredMessage | undefined> {
    const database = await this.getDatabase();
    return database.get(OPEN_ORBIT_DATABASE.STORE.MESSAGES, messageId);
  }

  public async has(messageId: string): Promise<boolean> {
    const message = await this.get(messageId);
    return message !== undefined;
  }

  public async getByConversationId(conversationId: string): Promise<InterfaceStoredMessage[]> {
    const normalizedConversationId = conversationId.trim();

    if (normalizedConversationId.length === 0) {
      throw new ValidationError("Conversation id must not be empty.");
    }

    const database = await this.getDatabase();
    const messages = await database.getAllFromIndex(
      OPEN_ORBIT_DATABASE.STORE.MESSAGES,
      OPEN_ORBIT_DATABASE.INDEX.MESSAGES_BY_CONVERSATION_ID,
      normalizedConversationId,
    );

    return messages.toSorted(compareStoredMessages);
  }

  public async getByConversationIdPage(
    input: InterfaceGetConversationMessagesPageInput,
  ): Promise<InterfaceConversationMessagesPage> {
    const conversationId = input.conversationId.trim();
    const offset = input.offset;
    const limit = input.limit;

    if (conversationId.length === 0) {
      throw new ValidationError("Conversation id must not be empty.");
    }

    if (!Number.isInteger(offset) || offset < 0) {
      throw new ValidationError("Offset must be a non-negative integer.");
    }

    if (!Number.isInteger(limit) || limit <= 0) {
      throw new ValidationError("Limit must be a positive integer.");
    }

    const database = await this.getDatabase();
    const range = IDBKeyRange.bound(
      [
        conversationId,
        CONVERSATION_CONSTANT.MESSAGE_ORDER_MIN_DEPTH,
        CONVERSATION_CONSTANT.MESSAGE_ORDER_MIN_STRING,
        CONVERSATION_CONSTANT.MESSAGE_ORDER_MIN_STRING,
      ],
      [
        conversationId,
        CONVERSATION_CONSTANT.MESSAGE_ORDER_MAX_DEPTH,
        CONVERSATION_CONSTANT.MESSAGE_ORDER_MAX_STRING,
        CONVERSATION_CONSTANT.MESSAGE_ORDER_MAX_STRING,
      ],
    );

    const transaction = database.transaction(OPEN_ORBIT_DATABASE.STORE.MESSAGES, "readonly");
    const index = transaction.store.index(OPEN_ORBIT_DATABASE.INDEX.MESSAGES_BY_CONVERSATION_ORDER);

    let cursor = await index.openCursor(range, "prev");
    let skipped = 0;

    while (cursor && skipped < offset) {
      skipped += 1;
      cursor = await cursor.continue();
    }

    const messages: InterfaceStoredMessage[] = [];

    while (cursor && messages.length < limit) {
      messages.push(cursor.value);
      cursor = await cursor.continue();
    }

    const hasMore = cursor !== null;
    await transaction.done;

    return {
      messages: messages.toSorted(compareStoredMessages),
      hasMore,
      nextOffset: hasMore ? offset + messages.length : null,
    };
  }

  public async findByHash(conversationId: string, hash: string): Promise<InterfaceStoredMessage | undefined> {
    const normalizedConversationId = conversationId.trim();
    const normalizedHash = hash.trim();

    if (normalizedConversationId.length === 0 || normalizedHash.length === 0) {
      return undefined;
    }

    const database = await this.getDatabase();
    const conversationMessages = await database.getAllFromIndex(
      OPEN_ORBIT_DATABASE.STORE.MESSAGES,
      OPEN_ORBIT_DATABASE.INDEX.MESSAGES_BY_CONVERSATION_ID,
      normalizedConversationId,
    );

    return conversationMessages.find((message) => message.hash === normalizedHash);
  }

  public async add(message: InterfaceStoredMessage): Promise<InterfaceStoredMessage> {
    const storedMessage = this.normalizeMessage(message);
    const database = await this.getDatabase();
    const existingMessage = await database.get(OPEN_ORBIT_DATABASE.STORE.MESSAGES, storedMessage.id);

    if (existingMessage !== undefined) {
      throw new AlreadyExistsError(`Message "${storedMessage.id}" already exists in storage.`);
    }

    const existingHashMessage = await this.findByHash(storedMessage.conversationId, storedMessage.hash);

    if (existingHashMessage !== undefined) {
      throw new ValidationError(
        `Message hash "${storedMessage.hash}" already exists in conversation "${storedMessage.conversationId}".`,
      );
    }

    await database.add(OPEN_ORBIT_DATABASE.STORE.MESSAGES, storedMessage);

    return storedMessage;
  }

  public async update(message: InterfaceStoredMessage): Promise<InterfaceStoredMessage> {
    const storedMessage = this.normalizeMessage(message);
    const database = await this.getDatabase();
    const existingMessage = await database.get(OPEN_ORBIT_DATABASE.STORE.MESSAGES, storedMessage.id);

    if (existingMessage === undefined) {
      throw new NotFoundError(`Message "${storedMessage.id}" was not found in storage.`);
    }

    await database.put(OPEN_ORBIT_DATABASE.STORE.MESSAGES, storedMessage);

    return storedMessage;
  }

  public async remove(messageId: string): Promise<boolean> {
    const normalizedId = messageId.trim();

    if (normalizedId.length === 0) {
      throw new ValidationError("Message id must not be empty.");
    }

    const database = await this.getDatabase();
    const existingMessage = await database.get(OPEN_ORBIT_DATABASE.STORE.MESSAGES, normalizedId);

    if (existingMessage === undefined) {
      return false;
    }

    await database.delete(OPEN_ORBIT_DATABASE.STORE.MESSAGES, normalizedId);

    return true;
  }

  public async removeByConversationId(conversationId: string): Promise<number> {
    const normalizedConversationId = conversationId.trim();

    if (normalizedConversationId.length === 0) {
      throw new ValidationError("Conversation id must not be empty.");
    }

    const database = await this.getDatabase();
    const transaction = database.transaction(OPEN_ORBIT_DATABASE.STORE.MESSAGES, "readwrite");
    const index = transaction.store.index(OPEN_ORBIT_DATABASE.INDEX.MESSAGES_BY_CONVERSATION_ID);
    let cursor = await index.openCursor(normalizedConversationId);
    let removedCount = 0;

    while (cursor) {
      await cursor.delete();
      removedCount += 1;
      cursor = await cursor.continue();
    }

    await transaction.done;

    return removedCount;
  }

  private normalizeMessage(message: InterfaceStoredMessage): InterfaceStoredMessage {
    const id = message.id.trim();
    const hash = message.hash.trim();
    const author = message.author.trim();
    const conversationId = message.conversationId.trim();
    const receivedAt = message.receivedAt.trim();
    const parentHash = message.parentHash?.trim() ?? null;
    const signature = message.signature.trim();

    if (id.length === 0) {
      throw new ValidationError("Message id must not be empty.");
    }

    if (hash.length === 0) {
      throw new ValidationError("Message hash must not be empty.");
    }

    if (author.length === 0) {
      throw new ValidationError("Message author must not be empty.");
    }

    if (conversationId.length === 0) {
      throw new ValidationError("Conversation id must not be empty.");
    }

    if (receivedAt.length === 0) {
      throw new ValidationError("Message receivedAt must not be empty.");
    }

    if (parentHash !== null && parentHash.length === 0) {
      throw new ValidationError("Message parentHash must not be empty when provided.");
    }

    if (!Number.isInteger(message.depth) || message.depth < 0) {
      throw new ValidationError("Message depth must be a non-negative integer.");
    }

    if (typeof message.content !== "string" || message.content.length === 0) {
      throw new ValidationError("Message content must not be empty.");
    }

    if (signature.length === 0) {
      throw new ValidationError("Message signature must not be empty.");
    }

    const status = (message as { status?: unknown }).status;
    if (status !== "pending" && status !== "sent" && status !== "failed" && status !== "received") {
      throw new ValidationError("Message status is invalid.");
    }

    return {
      id,
      conversationId,
      parentHash,
      receivedAt,
      content: message.content,
      depth: message.depth,
      author,
      hash,
      signature,
      status,
    };
  }

  private getDatabase() {
    return getOpenOrbitDatabase();
  }
}

export const messageStorageService = new MessageStorageService();
