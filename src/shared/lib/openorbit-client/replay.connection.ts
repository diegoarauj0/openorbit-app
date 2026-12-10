import { ReplayClosedError, ReplayError, ReplayServerError, ReplayTimeoutError } from "./errors";
import { WebSocketClient } from "@/shared/lib/openorbit-client/websocket.client";
import { OPEN_ORBIT_CONSTANT } from "./openorbit.constant";
import * as types from "./replay.type";

const RECONNECT_DELAY_STEP_MS = 2500;
const DEFAULT_REQUEST_TIMEOUT_MS = 5000;

export class ReplayConnection {
  public readonly id: string;
  public readonly url: string;

  private readonly webSocketClient: WebSocketClient;

  private readonly eventListeners = new Map<string, Set<types.ReplayEventCallbackType>>();
  private readonly pendingMessages = new Set<types.InterfacePendingMessages>();

  private readonly statusListeners = new Set<types.CallbackType>();
  private readonly connectListeners = new Set<types.ConnectCallbackType>();
  private readonly disconnectListeners = new Set<types.DisconnectCallbackType>();

  private attempts = 1;
  private status: types.ConnectionStatusType = "connecting";

  constructor(url: string, id: string) {
    this.webSocketClient = new WebSocketClient(url);
    this.url = url;
    this.id = id;

    this.connect();
  }

  public get connectionStatus(): types.ConnectionStatusType {
    return this.status;
  }

  public onChangeConnectionStatus(callback: types.CallbackType): types.CallbackType {
    return this.addListener(this.statusListeners, callback);
  }

  public onConnect(callback: types.ConnectCallbackType): types.CallbackType {
    return this.addListener(this.connectListeners, callback);
  }

  public onDisconnect(callback: types.DisconnectCallbackType): types.CallbackType {
    return this.addListener(this.disconnectListeners, callback);
  }

  public send<PayloadType extends types.Payload>(options: types.InterfaceSendOptions<PayloadType>): Promise<string> {
    const { event, payload } = options;

    return new Promise((resolve, reject) => {
      if (this.status === "closed") {
        return reject(new ReplayError("WebSocket is not connected."));
      }

      const requestId = (payload?.requestId ?? this.randomRequestId()) as string;
      const data = this.encode(event, { ...payload, requestId });

      if (this.status !== "connected") {
        this.pendingMessages.add({ data, resolve, reject, requestId });
        return;
      }

      this.webSocketClient.getWebSocket().send(data);
      resolve(requestId);
    });
  }

  public on<Data extends Record<string, unknown>>(props: types.InterfaceSubscribeOptions<Data>): types.CallbackType {
    const { callback, event } = props;

    const handler: types.ReplayEventCallbackType = ({ data, event, requestId }) => {
      callback({ event, replay: this.id, requestId, data: data as Data });
    };

    const handlers = this.eventListeners.get(event) ?? new Set<types.ReplayEventCallbackType>();

    handlers.add(handler);
    this.eventListeners.set(event, handlers);

    return () => {
      const current = this.eventListeners.get(event);
      if (!current) return;

      current.delete(handler);

      if (current.size === 0) {
        this.eventListeners.delete(event);
      }
    };
  }

  public async request<Data extends Record<string, unknown>, PayloadType extends types.Payload>(options: {
    send: types.InterfaceSendOptions<PayloadType>;
    receive: string;
    timeout?: number;
  }): Promise<Data> {
    const { send, receive, timeout = DEFAULT_REQUEST_TIMEOUT_MS } = options;

    const requestId = await this.send(send);

    return new Promise<Data>((resolve, reject) => {
      let unsubscribe: types.CallbackType[] = [];

      const cleanup = () => {
        clearTimeout(timer);
        unsubscribe.forEach((callback) => callback());
        unsubscribe = [];
      };

      const timer = setTimeout(() => {
        cleanup();
        reject(new ReplayTimeoutError(receive, timeout));
      }, timeout);

      unsubscribe.push(
        this.on<Data>({
          event: "exception",
          callback: (response) => {
            if (response.requestId !== requestId) return;

            cleanup();
            reject(this.toServerError(response));

            unsubscribe.forEach((callback) => callback());
            unsubscribe = [];
          },
        }),
      );

      unsubscribe.push(
        this.on<Data>({
          event: receive,
          callback: (response) => {
            if (response.requestId !== requestId) return;

            cleanup();
            resolve(response.data);

            unsubscribe.forEach((callback) => callback());
            unsubscribe = [];
          },
        }),
      );
    });
  }

  public close(): void {
    if (this.status === "closed") return;

    const ws = this.webSocketClient.getWebSocket();

    this.setStatus("closed");

    if (ws !== null) {
      this.clearWebSocketEvents();
      this.webSocketClient.clearClient();
      ws.close();
    }

    this.eventListeners.clear();
    this.statusListeners.clear();
    this.rejectPendingMessages();

    this.disconnectListeners.forEach((callback) => callback(this));
  }

  private connect(): void {
    console.log(`connect to replay ${this.webSocketClient.url.host}`);

    this.setStatus("connecting");
    this.resetSocket();
  }

  private reconnect(): void {
    const { MAX_ATTEMPTS } = OPEN_ORBIT_CONSTANT.REPLAY;
    console.log(`reconnect to replay ${this.webSocketClient.url.host} ${this.attempts}/${MAX_ATTEMPTS}`);

    this.setStatus("reconnecting");
    this.resetSocket();
  }

  private resetSocket(): void {
    this.webSocketClient.resetClient();
    this.setWebSocketEvents();
  }

  private setStatus(status: types.ConnectionStatusType): void {
    if (this.status === status) return;

    this.status = status;
    this.statusListeners.forEach((callback) => callback());
  }

  private setWebSocketEvents(): void {
    const ws = this.webSocketClient.getWebSocket();

    ws.addEventListener("message", this.onMessage);
    ws.addEventListener("close", this.onClose);
    ws.addEventListener("error", this.onError);
    ws.addEventListener("open", this.onOpen);
  }

  private clearWebSocketEvents(): void {
    const ws = this.webSocketClient.getWebSocket();

    ws.removeEventListener("message", this.onMessage);
    ws.removeEventListener("close", this.onClose);
    ws.removeEventListener("error", this.onError);
    ws.removeEventListener("open", this.onOpen);
  }

  private onOpen = (): void => {
    this.attempts = 1;
    this.setStatus("connected");

    this.flushPendingMessages();
    this.connectListeners.forEach((callback) => callback(this));
  };

  private onClose = (): void => {
    if (this.attempts >= OPEN_ORBIT_CONSTANT.REPLAY.MAX_ATTEMPTS) {
      return this.close();
    }

    this.attempts += 1;
    this.clearWebSocketEvents();

    setTimeout(() => {
      if (this.status !== "closed") this.reconnect();
    }, this.attempts * RECONNECT_DELAY_STEP_MS);
  };

  private onError = (event: unknown): void => {
    console.error(event);
  };

  private onMessage = (event: MessageEvent): void => {
    const { event: eventName, data, requestId } = this.parseMessage(event);

    this.eventListeners.get(eventName)?.forEach((callback) => {
      try {
        callback({ event: eventName, data, requestId });
      } catch (err) {
        console.error(err);
      }
    });
  };

  private parseMessage(event: MessageEvent): { event: string; data: Record<string, unknown>; requestId: string } {
    if (typeof event.data !== "string") {
      throw new ReplayError("request must be a JSON", { cause: event });
    }

    const message = JSON.parse(event.data);

    if (typeof message.event !== "string") {
      throw new ReplayError("request.event must be a string", { cause: event });
    }

    if (typeof message.data?.requestId !== "string") {
      throw new ReplayError("request.data.requestId must be a string.", { cause: event });
    }

    return { event: message.event, data: message.data, requestId: message.data.requestId };
  }

  private flushPendingMessages(): void {
    const ws = this.webSocketClient.getWebSocket();

    this.pendingMessages.forEach((message) => {
      try {
        ws.send(message.data);
        message.resolve(message.requestId);
      } catch (err) {
        console.warn(err);
        message.reject(err);
      }
    });

    this.pendingMessages.clear();
  }

  private rejectPendingMessages(): void {
    this.pendingMessages.forEach((message) => message.reject(new ReplayClosedError()));
    this.pendingMessages.clear();
  }

  private encode(event: string, data: types.Payload & { requestId: string }): Uint8Array<ArrayBuffer> {
    return new TextEncoder().encode(JSON.stringify({ event, data }));
  }

  private toServerError(response: { requestId: string; data: Record<string, unknown> }): ReplayServerError {
    const { type, message, details } = response.data;
    return new ReplayServerError(String(type ?? "UNKNOWN"), String(message ?? "unknown"), details, response.requestId);
  }

  private randomRequestId(): string {
    return crypto.randomUUID();
  }

  private addListener<T>(set: Set<T>, callback: T): types.CallbackType {
    set.add(callback);
    return () => set.delete(callback);
  }
}
