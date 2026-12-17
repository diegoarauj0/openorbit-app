import type { InterfaceStoredMessage } from "@/features/conversations/types/storedMessage.type";
import { ValidationError } from "@/shared/errors";
import { CONVERSATION_CONSTANT } from "@/features/conversations/constants/conversation.constant";

export const CONVERSATION_MESSAGE_PAGE_SIZE = CONVERSATION_CONSTANT.MESSAGE_PAGE_SIZE;

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const SHA256_HEX_REGEX = /^[a-f0-9]{64}$/i;
const MESSAGE_HASH_ALGORITHM = "SHA-256";

export interface InterfaceMessageHashPayload {
  id: string;
  conversationId: string;
  parentHash: string | null;
  author: string;
  content: string;
  depth: number;
  receivedAt: string;
}

export function buildConversationId(localPublicKey: string, peerPublicKey: string): string {
  const normalizedLocalPublicKey = localPublicKey.trim();
  const normalizedPeerPublicKey = peerPublicKey.trim();

  if (normalizedLocalPublicKey.length === 0) {
    throw new ValidationError("Local public key must not be empty.");
  }

  if (normalizedPeerPublicKey.length === 0) {
    throw new ValidationError("Peer public key must not be empty.");
  }

  const [firstPublicKey, secondPublicKey] = [normalizedLocalPublicKey, normalizedPeerPublicKey].toSorted();

  return `${firstPublicKey}${CONVERSATION_CONSTANT.ID_SEPARATOR}${secondPublicKey}`;
}

export function isConversationParticipant(conversationId: string, publicKey: string): boolean {
  const normalizedConversationId = conversationId.trim();
  const normalizedPublicKey = publicKey.trim();

  if (normalizedConversationId.length === 0 || normalizedPublicKey.length === 0) {
    return false;
  }

  const participants = normalizedConversationId.split(CONVERSATION_CONSTANT.ID_SEPARATOR);

  if (participants.length !== CONVERSATION_CONSTANT.PARTICIPANTS_COUNT) {
    return false;
  }

  return participants.includes(normalizedPublicKey);
}

export function getConversationParticipants(conversationId: string): [string, string] | null {
  const participants = conversationId.trim().split(CONVERSATION_CONSTANT.ID_SEPARATOR);

  if (participants.length !== CONVERSATION_CONSTANT.PARTICIPANTS_COUNT) {
    return null;
  }

  const [firstParticipant, secondParticipant] = participants;

  if (firstParticipant.length === 0 || secondParticipant.length === 0) {
    return null;
  }

  return [firstParticipant, secondParticipant];
}

export function isValidUuid(value: string): boolean {
  return UUID_REGEX.test(value);
}

export function isValidSha256Hex(value: string): boolean {
  return SHA256_HEX_REGEX.test(value);
}

export function buildMessageHashPayload(message: InterfaceMessageHashPayload): InterfaceMessageHashPayload {
  return {
    id: message.id,
    conversationId: message.conversationId,
    parentHash: message.parentHash,
    author: message.author,
    content: message.content,
    depth: message.depth,
    receivedAt: message.receivedAt,
  };
}

export async function generateMessageHash(message: InterfaceMessageHashPayload): Promise<string> {
  const payload = JSON.stringify(buildMessageHashPayload(message));
  const bytes = new TextEncoder().encode(payload);
  const digest = await crypto.subtle.digest(MESSAGE_HASH_ALGORITHM, bytes);

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export function getMaxDepthForAuthor(messages: readonly InterfaceStoredMessage[], author: string): number | null {
  let maxDepth: number | null = null;

  for (const message of messages) {
    if (message.author !== author) {
      continue;
    }

    if (maxDepth === null || message.depth > maxDepth) {
      maxDepth = message.depth;
    }
  }

  return maxDepth;
}

export function compareStoredMessages(left: InterfaceStoredMessage, right: InterfaceStoredMessage): number {
  if (left.depth !== right.depth) {
    return left.depth - right.depth;
  }

  const receivedAtComparison = left.receivedAt.localeCompare(right.receivedAt);

  if (receivedAtComparison !== 0) {
    return receivedAtComparison;
  }

  return left.hash.localeCompare(right.hash);
}

export function sortStoredMessages(messages: readonly InterfaceStoredMessage[]): InterfaceStoredMessage[] {
  return [...messages].toSorted(compareStoredMessages);
}
