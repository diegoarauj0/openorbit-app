import type { OPEN_ORBIT_CONSTANT } from "../openorbit.constant.js";

export type AuthenticateStatusType = "authenticating" | "authenticated" | "unauthenticated";
export type ConnectionStatusType = "connecting" | "connected" | "reconnecting" | "closed";
export type AsyncCallback<Data = void> = (data: Data) => void | Promise<void>;
export type CallbackType<Data = void> = (data: Data) => void;
export type Payload = Record<string, unknown>;

export type EventNameType = (typeof OPEN_ORBIT_CONSTANT.EVENT_NAME)[keyof typeof OPEN_ORBIT_CONSTANT.EVENT_NAME];

export type DisconnectCallbackType = (replay: InterfaceReplay) => void;
export type ConnectCallbackType = (replay: InterfaceReplay) => void;

export interface InterfaceReplaySnapshot {
  id: string;
  name: string;
  url: string;
  connectionStatus: ConnectionStatusType;
  authenticateStatus: AuthenticateStatusType;
}

export interface InterfaceReplayEvent<Data extends Payload = Payload> {
  event: string;
  requestId: string;
  data: Data;
}

export interface InterfaceSubscribeOptions<Data extends Payload = Payload> {
  event: string;

  callback: AsyncCallback<{
    event: string;
    replay: string;
    requestId: string;
    data: Data;
  }>;
}

export interface InterfacePendingMessages {
  resolve: (requestId: string) => void;
  reject: (reason: unknown) => void;
  data: Uint8Array<ArrayBuffer>;
  requestId: string;
}

export type ReplayEventCallbackType = CallbackType<{
  data: Record<string, unknown>;
  requestId: string;
  event: string;
}>;

export interface InterfaceSendOptions<T extends Payload> {
  event: EventNameType;
  payload?: T;
}

export interface InterfaceRequestOptions<PayloadType extends Payload> {
  send: InterfaceSendOptions<PayloadType>;
  timeout?: number;
  receive: string;
}

export interface KeyPair {
  privateKey: string;
  publicKey: string;
}

export type ReplayManagerEvent = "added" | "removed";
export type ReplayManagerListener = (event: ReplayManagerEvent, replayId: string) => void;

export interface InterfaceReplay {
  readonly connectionStatus: ConnectionStatusType;

  onChangeConnectionStatus(callback: CallbackType): CallbackType;
  onDisconnect(callback: DisconnectCallbackType): CallbackType;
  onConnect(callback: ConnectCallbackType): CallbackType;

  send<PayloadType extends Payload>(options: InterfaceSendOptions<PayloadType>): Promise<string>;
  on<Data extends Record<string, unknown>>(props: InterfaceSubscribeOptions<Data>): CallbackType;
  request<Data extends Record<string, unknown>, PayloadType extends Payload>(
    options: InterfaceRequestOptions<PayloadType>,
  ): Promise<Data>;
}
