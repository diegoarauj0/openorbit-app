export type MessageDeliveryStatus = "pending" | "sent" | "failed" | "received";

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
  status: MessageDeliveryStatus;
}

export type AddStoredMessageType = Omit<InterfaceStoredMessage, "depth" | "status">;
