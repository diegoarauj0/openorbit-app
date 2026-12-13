import { type PeerMessageService, peerMessageService } from "@/shared/lib/openorbit-client/peer/peer.message";
import { OPEN_ORBIT_CONSTANT } from "@/shared/lib/openorbit-client/openorbit.constant";

const CONTACT_REQUEST_DECISION_TIMEOUT_MS = 5 * 60_000;
const KEY_EXCHANGE_TIMEOUT_MS = 30_000;
const SYMMETRIC_KEY_LENGTH_BYTES = 32;

type PeerHandshakeEvent = "peer.request.received" | "peer.request.rejected" | "peer.added" | "peer.error";

interface PeerHandshakeEventMap {
  "peer.request.received": {
    messageId: string;
    publicKey: string;
    replay: string;
  };
  "peer.request.rejected": {
    peerId: string;
  };
  "peer.added": {
    peerId: string;
    symmetricKey: string;
  };
  "peer.error": {
    peerId: string;
    error: Error;
  };
}

type HandshakeStatus = "outgoingRequest" | "incomingRequest" | "waitingKeyExchange" | "waitingConfirmation";

interface PeerHandshakeState {
  messageId: string;
  status: HandshakeStatus;
  symmetricKey?: string;
  timeout?: ReturnType<typeof setTimeout>;
}

class PeerHandshakeService {
  private readonly listeners = new Map<PeerHandshakeEvent, Set<(data: any) => void>>();

  private readonly peerMessageService: PeerMessageService = peerMessageService;

  private readonly handshakes = new Map<string, PeerHandshakeState>();

  public initialize(): void {
    this.peerMessageService.on({
      event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CONTACT_REQUEST,
      handler: ({ from, messageId, replay }) => {
        this.onPeerRequest(from, replay, messageId);
      },
    });

    this.peerMessageService.on({
      event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CONTACT_RESPONSE,
      handler: ({ from, messageId, payload }) => {
        if (messageId === undefined) return;
        if (typeof (payload as { accepted: boolean }).accepted !== "boolean") return;
        this.onPeerResponse(from, messageId, payload as { accepted: boolean });
      },
    });

    this.peerMessageService.on({
      event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CONTACT_KEY_EXCHANGE,
      handler: ({ from, messageId, payload }) => {
        if (messageId === undefined) return;
        if (typeof (payload as { symmetricKey: string }).symmetricKey !== "string") return;
        this.onKeyExchange(from, messageId, payload as { symmetricKey: string });
      },
    });

    this.peerMessageService.on({
      event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CONTACT_KEY_EXCHANGE_CONFIRMED,
      handler: ({ from, messageId }) => {
        if (messageId === undefined) return;
        this.onKeyExchangeConfirmed(from, messageId);
      },
    });
  }

  private generateSymmetricKey(): string {
    const bytes = crypto.getRandomValues(new Uint8Array(SYMMETRIC_KEY_LENGTH_BYTES));

    return Array.from(bytes)
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  }

  private onPeerRequest(from: string, replay: string, messageId?: string): void {
    if (!messageId || this.handshakes.has(from)) return;

    const handshake: PeerHandshakeState = {
      messageId,
      status: "incomingRequest",
    };

    handshake.timeout = setTimeout(() => {
      this.handshakes.delete(from);
    }, CONTACT_REQUEST_DECISION_TIMEOUT_MS);

    this.handshakes.set(from, handshake);

    this.emit("peer.request.received", {
      messageId,
      publicKey: from,
      replay,
    });
  }

  private async onPeerResponse(from: string, messageId: string, payload: { accepted: boolean }): Promise<void> {
    const handshake = this.handshakes.get(from);

    if (!handshake || handshake.messageId !== messageId || handshake.status !== "outgoingRequest") {
      return;
    }

    this.clearTimeout(handshake);

    if (!payload.accepted) {
      this.handshakes.delete(from);

      return this.emit("peer.request.rejected", {
        peerId: from,
      });
    }

    try {
      const symmetricKey = this.generateSymmetricKey();

      handshake.status = "waitingConfirmation";
      handshake.symmetricKey = symmetricKey;

      this.setTimeout(from, KEY_EXCHANGE_TIMEOUT_MS);

      await this.peerMessageService.send({
        to: from,
        messageId,
        content: {
          event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CONTACT_KEY_EXCHANGE,
          payload: { symmetricKey },
        },
      });
    } catch (error) {
      this.fail(from, error);
    }
  }

  private async onKeyExchange(from: string, messageId: string, payload: { symmetricKey: string }): Promise<void> {
    const handshake = this.handshakes.get(from);

    if (!handshake || handshake.messageId !== messageId || handshake.status !== "waitingKeyExchange") {
      return;
    }

    if (typeof payload.symmetricKey !== "string" || !/^[a-f0-9]{64}$/i.test(payload.symmetricKey)) {
      this.fail(from, new Error("Invalid symmetric key."));
      return;
    }

    this.clearTimeout(handshake);

    try {
      handshake.symmetricKey = payload.symmetricKey;

      await this.peerMessageService.send({
        to: from,
        messageId,
        content: {
          event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CONTACT_KEY_EXCHANGE_CONFIRMED,
          payload: {},
        },
      });

      this.handshakes.delete(from);

      this.emit("peer.added", {
        symmetricKey: handshake.symmetricKey,
        peerId: from,
      });
    } catch (error) {
      this.fail(from, error);
    }
  }

  private onKeyExchangeConfirmed(from: string, messageId: string): void {
    const handshake = this.handshakes.get(from);

    if (
      !handshake ||
      handshake.messageId !== messageId ||
      handshake.status !== "waitingConfirmation" ||
      handshake.symmetricKey === undefined
    ) {
      return;
    }

    this.clearTimeout(handshake);
    this.handshakes.delete(from);

    this.emit("peer.added", {
      symmetricKey: handshake.symmetricKey,
      peerId: from,
    });
  }

  private setTimeout(peerId: string, duration: number): void {
    const handshake = this.handshakes.get(peerId);
    if (!handshake) return;

    this.clearTimeout(handshake);

    handshake.timeout = setTimeout(() => {
      this.fail(peerId, new Error("Tempo limite do handshake excedido."));
    }, duration);
  }

  private clearTimeout(handshake: PeerHandshakeState): void {
    if (handshake.timeout) {
      clearTimeout(handshake.timeout);
      handshake.timeout = undefined;
    }
  }

  private fail(peerId: string, error: unknown): void {
    const handshake = this.handshakes.get(peerId);

    if (handshake) {
      this.clearTimeout(handshake);
      this.handshakes.delete(peerId);
    }

    this.emit("peer.error", {
      peerId,
      error: error instanceof Error ? error : new Error(String(error)),
    });
  }

  private emit<K extends PeerHandshakeEvent>(event: K, data: PeerHandshakeEventMap[K]): void {
    this.listeners.get(event)?.forEach((callback) => {
      callback(data);
    });
  }

  public async start(peerId: string): Promise<void> {
    if (this.handshakes.has(peerId)) return;

    const messageId = crypto.randomUUID();

    const handshake: PeerHandshakeState = {
      messageId,
      status: "outgoingRequest",
    };

    this.handshakes.set(peerId, handshake);

    this.setTimeout(peerId, CONTACT_REQUEST_DECISION_TIMEOUT_MS);

    try {
      await this.peerMessageService.send({
        to: peerId,
        messageId,
        content: {
          event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CONTACT_REQUEST,
          payload: {},
        },
      });
    } catch (error) {
      this.fail(peerId, error);
      throw error;
    }
  }

  public async accept(publicKey: string): Promise<void> {
    const handshake = this.handshakes.get(publicKey);

    if (!handshake || handshake.status !== "incomingRequest") return;

    this.clearTimeout(handshake);

    handshake.status = "waitingKeyExchange";

    this.setTimeout(publicKey, KEY_EXCHANGE_TIMEOUT_MS);

    try {
      await this.peerMessageService.send({
        to: publicKey,
        messageId: handshake.messageId,
        content: {
          event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CONTACT_RESPONSE,
          payload: { accepted: true },
        },
      });
    } catch (error) {
      this.fail(publicKey, error);
      throw error;
    }
  }

  public async reject(publicKey: string): Promise<void> {
    const handshake = this.handshakes.get(publicKey);

    if (!handshake || handshake.status !== "incomingRequest") return;

    this.clearTimeout(handshake);
    this.handshakes.delete(publicKey);

    await this.peerMessageService.send({
      to: publicKey,
      messageId: handshake.messageId,
      content: {
        event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CONTACT_RESPONSE,
        payload: { accepted: false },
      },
    });
  }

  public on<K extends PeerHandshakeEvent>(event: K, callback: (data: PeerHandshakeEventMap[K]) => void): () => void {
    let listeners = this.listeners.get(event);

    if (!listeners) {
      listeners = new Set();
      this.listeners.set(event, listeners);
    }

    listeners.add(callback);

    return () => {
      listeners?.delete(callback);

      if (listeners?.size === 0) this.listeners.delete(event);
    };
  }
}

export const peerHandshakeService = new PeerHandshakeService();
