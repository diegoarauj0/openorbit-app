export class ReplayError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = new.target.name;
  }
}

export class ReplayClosedError extends ReplayError {
  constructor(message = "Replay connection closed.") {
    super(message);
  }
}

export class ReplayDisconnectedError extends ReplayError {
  constructor(message = "Replay connection lost before a response arrived.") {
    super(message);
  }
}

export class ReplayTimeoutError extends ReplayError {
  public readonly timeoutMs: number;
  public readonly receive: string;

  constructor(receive: string, timeoutMs: number) {
    super(`Request timeout (${timeoutMs}ms) waiting for "${receive}".`);

    this.timeoutMs = timeoutMs;
    this.receive = receive;
  }
}

export class ReplayServerError extends ReplayError {
  public readonly details: unknown = null;
  public readonly requestId?: string;
  public readonly type: string;

  constructor(type: string, message: string, details: unknown = null, requestId?: string) {
    super(message);

    this.requestId = requestId;
    this.details = details;
    this.type = type;
  }
}
