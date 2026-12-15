export interface InterfaceStoredMessage {
  conversationId: string;
  parentHash: string | null;
  receivedAt: string;
  content: string;
  depth: number;
  author: string;
  hash: string;
  id: string;
  signature: string;
}

export type AddStoredMessageType = Omit<InterfaceStoredMessage, "depth">;
