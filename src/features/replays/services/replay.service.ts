import { WebSocketService } from "@/shared/services/websocket.service.js";
import { OPEN_ORBIT_CONSTANT } from "../constants/openorbit.constant.js";
import type * as type from "../types/replay.type.js";

export class ReplayService {
  private readonly listeners = new Map<string, Set<type.ReplayEventCallbackType>>();
  private readonly pendingMessages = new Set<type.InterfacePendingMessages>();
  private readonly statusListeners = new Set<type.CallbackType>();
  private readonly webSocketService: WebSocketService;

  private attempts: number = 1;
  private status: type.ConnectionStatusType = "connecting";

  public readonly id: string;
  public readonly url: string;

  constructor(url: string, id: string) {
    this.webSocketService = new WebSocketService(url);
    this.id = id;
    this.url = url;

    this.connect();
  }

  public get connectionStatus(): type.ConnectionStatusType {
    return this.status;
  }

  public subscribeStatus(callback: type.CallbackType): type.CallbackType {
    this.statusListeners.add(callback);

    return () => {
      this.statusListeners.delete(callback);
    };
  }

  public send<PayloadType extends type.Payload>(options: type.InterfaceSendOptions<PayloadType>): Promise<string> {
    const { event, payload } = options;

    const ws = this.webSocketService.getWebSocket();

    return new Promise((resolve, reject) => {
      if (this.status === "closed") return reject(Error("WebSocket is not connected."));

      const requestId = (payload?.requestId ?? this.randomRequestId()) as string;
      const requestBuffer = this.dataToBuffer(event, { ...payload, requestId });

      if (this.status !== "connected") {
        return this.pendingMessages.add({
          data: requestBuffer,
          resolve: resolve,
          reject: reject,
          requestId,
        });
      }

      ws.send(requestBuffer);

      return resolve(requestId);
    });
  }

  public on<Data extends Record<string, unknown>>(props: type.InterfaceSubscribeOptions<Data>): type.CallbackType {
    const { callback, event } = props;

    const handle: type.ReplayEventCallbackType = (props) => {
      const { data, event, requestId } = props;
      return callback({ event, replay: this.id, requestId, data: data as Data });
    };

    const callbacks = this.listeners.get(event) ?? new Set<type.ReplayEventCallbackType>();

    callbacks.add(handle);

    this.listeners.set(event, callbacks);

    return () => {
      const callbacks = this.listeners.get(event);
      if (!callbacks) return;

      callbacks.delete(handle);

      if (callbacks.size === 0) {
        this.listeners.delete(event);
      }
    };
  }

  public async request<Data extends Record<string, unknown>, PayloadType extends type.Payload>(options: {
    send: type.InterfaceSendOptions<PayloadType>;
    timeout?: number;
    receive: string;
  }): Promise<Data> {
    const { send, receive, timeout = 5000 } = options;

    const requestId = await this.send(send);

    return new Promise((resolve, reject) => {
      let unsubscribe: type.CallbackType | undefined;

      const timer = setTimeout(() => {
        unsubscribe?.();
        reject(new Error(`Request timeout: ${receive}`));
      }, timeout);

      try {
        const callback = (response: { requestId: string; data: Data }) => {
          if (response.requestId !== requestId) return;

          clearTimeout(timer);
          unsubscribe?.();
          resolve(response.data);
        };

        unsubscribe = this.on<Data>({ event: receive, callback });
      } catch (err) {
        clearTimeout(timer);
        unsubscribe?.();
        reject(err);
      }
    });
  }

  private setStatus(status: type.ConnectionStatusType): void {
    if (this.status === status) return;

    this.status = status;

    this.statusListeners.forEach((callback) => callback());
  }

  private connect(): void {
    console.log(`connect to replay ${this.webSocketService.url.host}`);

    this.setStatus("connecting");

    this.webSocketService.resetClient();
    this.setWebSocketEvents();
  }

  private reconnect(): void {
    console.log(
      `reconnect to replay ${this.webSocketService.url.host} ${this.attempts}/${OPEN_ORBIT_CONSTANT.REPLAY.MAX_ATTEMPTS}`,
    );

    this.setStatus("reconnecting");

    this.webSocketService.resetClient();
    this.setWebSocketEvents();
  }

  public close(): void {
    if (this.status === "closed") return;

    const ws = this.webSocketService.getWebSocket();

    this.setStatus("closed");

    if (ws !== null) {
      this.clearWebSocketEvents();
      this.webSocketService.clearClient();

      ws.close();
    }

    this.listeners.clear();
    this.statusListeners.clear();

    for (const message of this.pendingMessages) {
      this.pendingMessages.delete(message);
      message.reject(new Error("Replay connection closed."));
    }
  }

  private clearWebSocketEvents(): void {
    const ws = this.webSocketService.getWebSocket();

    ws.removeEventListener("message", this.onMessage);
    ws.removeEventListener("close", this.onClose);
    ws.removeEventListener("error", this.onError);
    ws.removeEventListener("open", this.onOpen);
  }

  private setWebSocketEvents(): void {
    const ws = this.webSocketService.getWebSocket();

    ws.addEventListener("message", this.onMessage);
    ws.addEventListener("close", this.onClose);
    ws.addEventListener("error", this.onError);
    ws.addEventListener("open", this.onOpen);
  }

  private onMessage = (event: MessageEvent): void => {
    const dataInString = event.data;

    if (typeof dataInString !== "string") {
      throw new Error("Invalid data", { cause: event });
    }

    const dataInJson = JSON.parse(dataInString);

    if (typeof dataInJson.event !== "string") {
      throw new Error("Invalid event", { cause: event });
    }

    if (typeof dataInJson.data.requestId !== "string") {
      throw new Error("Invalid requestId", { cause: event });
    }

    const callbacks = this.listeners.get(dataInJson.event);

    callbacks?.forEach((callback) => {
      try {
        callback({ data: dataInJson.data, event: dataInJson.event, requestId: dataInJson.data.requestId });
      } catch (err) {
        console.error(err);
      }
    });
  };

  private onClose = (): void => {
    if (this.attempts >= OPEN_ORBIT_CONSTANT.REPLAY.MAX_ATTEMPTS) {
      return this.close();
    }

    this.attempts += 1;

    this.clearWebSocketEvents();
    setTimeout(() => this.reconnect(), this.attempts * 2500);
  };

  private onError(event: unknown): void {
    console.error(event);
  }

  private onOpen = (): void => {
    this.setStatus("connected");

    const ws = this.webSocketService.getWebSocket();

    this.attempts = 1;

    this.pendingMessages.forEach((order) => {
      try {
        ws.send(order.data);
        order.resolve(order.requestId);
      } catch (err) {
        console.warn(err);
        order.reject(err);
      }
    });

    this.pendingMessages.clear();
  };

  private dataToBuffer(event: string, data: type.Payload & { requestId: string }): Uint8Array<ArrayBuffer> {
    return new TextEncoder().encode(JSON.stringify({ event: event, data: data }));
  }

  private randomRequestId(): string {
    return crypto.randomUUID();
  }
}
