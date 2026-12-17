import { ConfigurationError } from "@/shared/errors";

export class WebSocketClient {
  public readonly url: URL;

  private webSocket: WebSocket | null = null;

  constructor(url: string) {
    this.url = new URL(url);
  }

  public clearClient(): void {
    this.webSocket = null;
  }

  public resetClient(): WebSocket {
    this.webSocket = new WebSocket(this.url);
    return this.webSocket;
  }

  public getWebSocket(): WebSocket {
    if (this.webSocket === null) throw new ConfigurationError("WebSocket is null.");
    return this.webSocket;
  }

  public getWebSocketOrNull(): WebSocket | null {
    return this.webSocket;
  }
}
