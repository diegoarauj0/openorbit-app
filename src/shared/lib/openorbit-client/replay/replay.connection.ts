import { OPEN_ORBIT_CONSTANT } from "../openorbit.constant.js";
import { WebSocketClient } from "../websocket.client.js";
import type * as types from "./replay.type.js";
import * as errors from "../errors.js";

const { MAX_ATTEMPTS, RECONNECT_DELAY_STEP_MS, REQUEST_TIMEOUT_MS } = OPEN_ORBIT_CONSTANT.REPLAY;

export class ReplayConnection implements types.InterfaceReplay {
  public readonly id: string;
  public readonly url: string;

  private readonly webSocketClient: WebSocketClient;

  private readonly eventListeners = new Map<string, Set<types.ReplayEventCallbackType>>();
  private readonly pendingMessages = new Set<types.InterfacePendingMessages>();
  private readonly pendingRequests = new Set<(error: Error) => void>();

  private readonly statusListeners = new Set<types.CallbackType>();
  private readonly connectListeners = new Set<types.ConnectCallbackType>();
  private readonly disconnectListeners = new Set<types.DisconnectCallbackType>();

  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private status: types.ConnectionStatusType = "connecting";
  private attempts = 0;
  private permanentlyClosed = false;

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
        return reject(new errors.ReplayClosedError("WebSocket is not connected."));
      }

      const requestId = typeof payload?.requestId === "string" ? payload.requestId : this.randomRequestId();
      const data = this.encode(event, { ...payload, requestId });

      if (this.status !== "connected") {
        this.pendingMessages.add({ data, resolve, reject, requestId });
        return;
      }

      try {
        this.webSocketClient.getWebSocket().send(data);
        resolve(requestId);
      } catch (err) {
        reject(err);
      }
    });
  }

  public on<Data extends Record<string, unknown>>(props: types.InterfaceSubscribeOptions<Data>): types.CallbackType {
    const { callback, event } = props;

    const handler: types.ReplayEventCallbackType = ({ data, requestId }) => {
      void Promise.resolve(callback({ event, replay: this.id, requestId, data: data as Data })).catch((err) => {
        console.error(err);
      });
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

  public request<Data extends Record<string, unknown>, PayloadType extends types.Payload>(
    options: types.InterfaceRequestOptions<PayloadType>,
  ): Promise<Data> {
    const { send, receive, timeout = REQUEST_TIMEOUT_MS } = options;

    const requestId = typeof send.payload?.requestId === "string" ? send.payload.requestId : this.randomRequestId();

    return new Promise<Data>((resolve, reject) => {
      const unsubscribes: types.CallbackType[] = [];

      let timer: ReturnType<typeof setTimeout> | undefined = undefined;
      let settled = false;

      const settle = (finish: () => void): void => {
        if (settled) return;
        settled = true;

        clearTimeout(timer);
        this.pendingRequests.delete(fail);
        this.discardPendingMessage(requestId);

        unsubscribes.forEach((unsubscribe) => unsubscribe());
        finish();
      };

      const fail = (error: Error): void => settle(() => reject(error));

      this.pendingRequests.add(fail);
      timer = setTimeout(() => fail(new errors.ReplayTimeoutError(receive, timeout)), timeout);

      unsubscribes.push(
        this.on<Data>({
          event: OPEN_ORBIT_CONSTANT.SYSTEM_EVENT_NAME.EXCEPTION,
          callback: (response) => {
            if (response.requestId !== requestId) return;
            fail(this.toServerError(response));
          },
        }),
      );

      const unsubscribe = this.on<Data>({
        event: receive,
        callback: (response) => {
          if (response.requestId !== requestId) return;
          settle(() => resolve(response.data));
        },
      });

      unsubscribes.push(unsubscribe);

      this.send({ event: send.event, payload: { ...send.payload, requestId } }).catch((err) => fail(this.toError(err)));
    });
  }

  public close(): void {
    if (this.permanentlyClosed) return;
    this.permanentlyClosed = true;

    this.setStatus("closed");

    if (this.reconnectTimer !== null) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }

    const ws = this.webSocketClient.getWebSocketOrNull();

    if (ws !== null) {
      this.clearWebSocketEvents();
      this.webSocketClient.clearClient();
      ws.close();
    }

    this.failPendingRequests(new errors.ReplayClosedError());
    this.rejectPendingMessages();

    const disconnectListeners = [...this.disconnectListeners];

    this.eventListeners.clear();
    this.statusListeners.clear();
    this.connectListeners.clear();
    this.disconnectListeners.clear();

    disconnectListeners.forEach((callback) => {
      try {
        callback(this);
      } catch (err) {
        console.error(err);
      }
    });
  }

  public retry(): void {
    if (this.permanentlyClosed) {
      throw new errors.ReplayClosedError("Replay connection was permanently closed.");
    }

    if (this.status !== "closed") return;

    if (this.reconnectTimer !== null) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }

    this.stopSocket();
    this.attempts = 0;
    this.connect();
  }

  private stopSocket(): void {
    const ws = this.webSocketClient.getWebSocketOrNull();

    if (ws === null) return;

    this.clearWebSocketEvents();
    this.webSocketClient.clearClient();

    try {
      ws.close();
    } catch (err) {
      console.warn(err);
    }
  }

  private connect(): void {
    this.setStatus("connecting");
    this.resetSocket();
  }

  private reconnect(): void {
    this.setStatus("reconnecting");
    console.warn(`Reconectando ao replay ${this.url} ${this.attempts}/${MAX_ATTEMPTS}`);
    this.resetSocket();
  }

  private resetSocket(): void {
    this.webSocketClient.resetClient();
    this.setWebSocketEvents();
  }

  private setStatus(status: types.ConnectionStatusType): void {
    if (this.status === status) return;

    this.status = status;
    [...this.statusListeners].forEach((callback) => callback());
  }

  private setWebSocketEvents(): void {
    const ws = this.webSocketClient.getWebSocket();

    ws.addEventListener("message", this.onMessage);
    ws.addEventListener("close", this.onClose);
    ws.addEventListener("error", this.onError);
    ws.addEventListener("open", this.onOpen);
  }

  private clearWebSocketEvents(): void {
    const ws = this.webSocketClient.getWebSocketOrNull();

    if (ws === null) return;

    ws.removeEventListener("message", this.onMessage);
    ws.removeEventListener("close", this.onClose);
    ws.removeEventListener("error", this.onError);
    ws.removeEventListener("open", this.onOpen);
  }

  private onOpen = (): void => {
    this.attempts = 0;
    this.setStatus("connected");

    this.flushPendingMessages();

    [...this.connectListeners].forEach((callback) => {
      try {
        callback(this);
      } catch (err) {
        console.error(err);
      }
    });
  };

  private onClose = (): void => {
    if (this.status === "closed") return;

    this.clearWebSocketEvents();

    if (this.attempts >= MAX_ATTEMPTS) {
      this.stopSocket();
      this.failPendingRequests(new errors.ReplayDisconnectedError());
      this.rejectPendingMessages();
      this.setStatus("closed");
      return;
    }

    this.attempts += 1;

    this.setStatus("reconnecting");
    this.failPendingRequests(new errors.ReplayDisconnectedError());

    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      if (this.status !== "closed") this.reconnect();
    }, this.attempts * RECONNECT_DELAY_STEP_MS);
  };

  private onError = (event: unknown): void => {
    console.error(event);
  };

  private onMessage = (event: MessageEvent): void => {
    let message: { event: string; data: Record<string, unknown>; requestId: string };

    try {
      message = this.parseMessage(event);
    } catch (err) {
      console.error(err);
      return;
    }

    const handlers = this.eventListeners.get(message.event);
    if (!handlers) return;

    [...handlers].forEach((callback) => {
      try {
        callback({ event: message.event, data: message.data, requestId: message.requestId });
      } catch (err) {
        console.error(err);
      }
    });
  };

  private parseMessage(event: MessageEvent): { event: string; data: Record<string, unknown>; requestId: string } {
    if (typeof event.data !== "string") {
      throw new errors.ReplayError("request must be a JSON", { cause: event });
    }

    let message: { event?: unknown; data?: Record<string, unknown> | null } | null;

    try {
      message = JSON.parse(event.data);
    } catch (cause) {
      throw new errors.ReplayError("request must be a valid JSON", { cause });
    }

    if (message === null || typeof message !== "object") {
      throw new errors.ReplayError("request must be an object", { cause: event });
    }

    if (typeof message.event !== "string") {
      throw new errors.ReplayError("request.event must be a string", { cause: event });
    }

    if (typeof message.data?.requestId !== "string") {
      throw new errors.ReplayError("request.data.requestId must be a string.", { cause: event });
    }

    return { event: message.event, data: message.data, requestId: message.data.requestId };
  }

  private flushPendingMessages(): void {
    const ws = this.webSocketClient.getWebSocket();

    const messages = [...this.pendingMessages];
    this.pendingMessages.clear();

    messages.forEach((message) => {
      try {
        ws.send(message.data);
        message.resolve(message.requestId);
      } catch (err) {
        console.warn(err);
        message.reject(err);
      }
    });
  }

  private rejectPendingMessages(): void {
    const messages = [...this.pendingMessages];
    this.pendingMessages.clear();

    messages.forEach((message) => message.reject(new errors.ReplayClosedError()));
  }

  private discardPendingMessage(requestId: string): void {
    this.pendingMessages.forEach((message) => {
      if (message.requestId === requestId) this.pendingMessages.delete(message);
    });
  }

  private failPendingRequests(error: Error): void {
    [...this.pendingRequests].forEach((fail) => fail(error));
  }

  private encode(event: string, data: types.Payload & { requestId: string }): Uint8Array<ArrayBuffer> {
    return new TextEncoder().encode(JSON.stringify({ event, data }));
  }

  private toServerError(response: { requestId: string; data: Record<string, unknown> }): errors.ReplayServerError {
    const { type, message, details } = response.data;
    return new errors.ReplayServerError(
      String(type ?? "UNKNOWN"),
      String(message ?? "unknown"),
      details,
      response.requestId,
    );
  }

  private toError(err: unknown): Error {
    return err instanceof Error ? err : new errors.ReplayError(String(err), { cause: err });
  }

  private randomRequestId(): string {
    return crypto.randomUUID();
  }

  private addListener<T>(set: Set<T>, callback: T): types.CallbackType {
    set.add(callback);
    return () => set.delete(callback);
  }
}
