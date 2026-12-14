export type InterfaceFindPeerByPublicKeyResponse = {
  exist: boolean;
};

export interface InterfaceSavedPeer {
  id: string;
  publicKey: string;
  name?: string;
}

export type PeerMessageEventType = string;

export interface InterfacePeerMessageContent<PayloadType = unknown> {
  event: PeerMessageEventType;
  payload: PayloadType;
}

export type InterfacePeerMessageDeliveredData = {
  requestId: string;
  to: string;
};

export type InterfacePeerMessageReceivedData = {
  requestId: string;
  from: string;
  content: string;
};

export interface InterfacePeerMessagePacket<PayloadType = unknown> {
  messageId: string;
  from: string;
  replayId: string;
  content: InterfacePeerMessageContent<PayloadType>;
}

export interface InterfaceSendToPeer<PayloadType = unknown> {
  content: InterfacePeerMessageContent<PayloadType>;
  messageId?: string;
  to: string;
}

export interface InterfaceRequestToPeer<PayloadType = unknown> extends InterfaceSendToPeer<PayloadType> {
  responseEvent?: PeerMessageEventType;
  timeoutMs?: number;
}

export type PeerIncomingContent<PayloadType> = InterfacePeerMessageContent<PayloadType> & { messageId?: string };

export type PeerMessageHandler<PayloadType = unknown> = (message: {
  messageId: string | undefined;
  replay: string;
  from: string;
  event: PeerMessageEventType;
  payload: PayloadType;
}) => void | Promise<void>;

