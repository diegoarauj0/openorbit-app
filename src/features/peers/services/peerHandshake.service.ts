import { type PeerMessageService, peerMessageService } from "@/shared/lib/openorbit-client/peer/peer.message";
import { AlreadyExistsError, OpenOrbitError, ValidationError } from "@/shared/errors";
import { OPEN_ORBIT_CONSTANT } from "@/shared/lib/openorbit-client/openorbit.constant";
import { isHex, toHex } from "@/shared/utils/bytes.util";
import { peerStorageService } from "./peerStorage.service";
import { LoggerService } from "@/shared/services/logger.service";
import { PEER_CONSTANT } from "@/features/peers/constants/peer.constant";
import type { InterfaceStoredPeer } from "@/features/peers/types/storedPeer.type";

type PeerHandshakeEvent = "peer.request.received" | "peer.request.rejected" | "peer.added" | "peer.error";

interface InterfacePeerAddedEvent {
  peerId: string;
  symmetricKey: string;
  localSignaturePrivateKey: string;
  localSignaturePublicKey: string;
  remoteSignaturePublicKey: string;
}

interface PeerHandshakeEventMap {
  "peer.request.received": {
    messageId: string;
    publicKey: string;
    replay: string;
    existingPeer?: InterfaceStoredPeer;
  };
  "peer.request.rejected": {
    peerId: string;
  };
  "peer.added": InterfacePeerAddedEvent;
  "peer.error": {
    peerId: string;
    error: Error;
  };
}

export type HandshakeStatus = "outgoingRequest" | "incomingRequest" | "waitingKeyExchange" | "waitingConfirmation";

interface InterfacePeerSignatureKeyPair {
  publicKey: string;
  privateKey: string;
}

interface PeerHandshakeState {
  messageId: string;
  status: HandshakeStatus;
  symmetricKey?: string;
  localSignaturePublicKey?: string;
  localSignaturePrivateKey?: string;
  remoteSignaturePublicKey?: string;
  timeout?: ReturnType<typeof setTimeout>;
}

class PeerHandshakeService {
  private readonly logger = new LoggerService("PeerHandshakeService");
  private readonly listeners = new Map<PeerHandshakeEvent, Set<(data: any) => void>>();
  private readonly changeListeners = new Set<() => void>();

  private readonly peerMessageService: PeerMessageService = peerMessageService;

  private readonly handshakes = new Map<string, PeerHandshakeState>();
  private messageUnsubscribes: Array<() => void> | null = null;

  public subscribe = (listener: () => void): (() => void) => {
    this.changeListeners.add(listener);
    return () => {
      this.changeListeners.delete(listener);
    };
  };

  public initialize(): () => void {
    if (this.messageUnsubscribes !== null) {
      return () => this.dispose();
    }

    this.messageUnsubscribes = [
      this.peerMessageService.on({
        event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CONTACT_REQUEST,
        handler: ({ from, messageId, replay }) => {
          this.onPeerRequest(from, replay, messageId);
        },
      }),

      this.peerMessageService.on({
        event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CONTACT_RESPONSE,
        handler: ({ from, messageId, payload }) => {
          if (messageId === undefined) return;
          if (typeof (payload as { accepted?: unknown }).accepted !== "boolean") return;
          this.onPeerResponse(from, messageId, payload as { accepted: boolean });
        },
      }),

      this.peerMessageService.on({
        event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CONTACT_KEY_EXCHANGE,
        handler: ({ from, messageId, payload }) => {
          if (messageId === undefined) return;
          void this.onKeyExchange(from, messageId, payload as { symmetricKey?: unknown; publicKey?: unknown });
        },
      }),

      this.peerMessageService.on({
        event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CONTACT_KEY_EXCHANGE_CONFIRMED,
        handler: ({ from, messageId, payload }) => {
          if (messageId === undefined) return;
          this.onKeyExchangeConfirmed(from, messageId, payload as { publicKey?: unknown });
        },
      }),
    ];

    return () => this.dispose();
  }

  public dispose(): void {
    this.messageUnsubscribes?.forEach((unsubscribe) => unsubscribe());
    this.messageUnsubscribes = null;
  }

  private generateSymmetricKey(): string {
    const bytes = crypto.getRandomValues(new Uint8Array(PEER_CONSTANT.SYMMETRIC_KEY_LENGTH_BYTES));

    return Array.from(bytes)
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  }

  private async generateSignatureKeyPair(): Promise<InterfacePeerSignatureKeyPair> {
    const keyPair = await crypto.subtle.generateKey({ name: "Ed25519" }, true, ["sign", "verify"]);
    const publicKey = new Uint8Array(await crypto.subtle.exportKey("raw", keyPair.publicKey));
    const privateKey = new Uint8Array(await crypto.subtle.exportKey("pkcs8", keyPair.privateKey));

    return {
      publicKey: toHex(publicKey),
      privateKey: toHex(privateKey),
    };
  }

  private isValidSymmetricKey(value: unknown): value is string {
    return typeof value === "string" && isHex(value) && value.length === PEER_CONSTANT.SYMMETRIC_KEY_LENGTH_BYTES * 2;
  }

  private isValidSignaturePublicKey(value: unknown): value is string {
    return typeof value === "string" && isHex(value) && value.length > 0;
  }

  private onPeerRequest(from: string, replay: string, messageId?: string): void {
    if (!messageId || this.handshakes.has(from)) return;

    const existingPeer = peerStorageService.getByPublicKey(from);

    if (existingPeer !== undefined) {
      this.logger.warn("Convite recebido de peer já adicionado; solicitando confirmação para reiniciar conversa.", {
        from,
        peerId: existingPeer.id,
      });
    }

    const handshake: PeerHandshakeState = {
      messageId,
      status: "incomingRequest",
    };

    handshake.timeout = setTimeout(() => {
      this.fail(from, new OpenOrbitError("Convite de contato expirou."));
    }, PEER_CONSTANT.CONTACT_REQUEST_DECISION_TIMEOUT_MS);

    this.handshakes.set(from, handshake);
    this.notify();

    this.emit("peer.request.received", {
      messageId,
      publicKey: from,
      replay,
      existingPeer,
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
      this.notify();

      return this.emit("peer.request.rejected", {
        peerId: from,
      });
    }

    try {
      const symmetricKey = this.generateSymmetricKey();
      const signatureKeyPair = await this.generateSignatureKeyPair();

      handshake.status = "waitingConfirmation";
      handshake.symmetricKey = symmetricKey;
      handshake.localSignaturePublicKey = signatureKeyPair.publicKey;
      handshake.localSignaturePrivateKey = signatureKeyPair.privateKey;
      this.notify();

      this.setTimeout(from, PEER_CONSTANT.KEY_EXCHANGE_TIMEOUT_MS);

      await this.peerMessageService.send({
        to: from,
        messageId,
        content: {
          event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CONTACT_KEY_EXCHANGE,
          payload: {
            symmetricKey,
            publicKey: signatureKeyPair.publicKey,
          },
        },
      });
    } catch (error) {
      this.fail(from, error);
    }
  }

  private async onKeyExchange(
    from: string,
    messageId: string,
    payload: { symmetricKey?: unknown; publicKey?: unknown },
  ): Promise<void> {
    const handshake = this.handshakes.get(from);

    if (!handshake || handshake.messageId !== messageId || handshake.status !== "waitingKeyExchange") {
      return;
    }

    if (!this.isValidSymmetricKey(payload.symmetricKey)) {
      this.fail(from, new ValidationError("Invalid symmetric key."));
      return;
    }

    if (!this.isValidSignaturePublicKey(payload.publicKey)) {
      this.fail(from, new ValidationError("Invalid remote signature public key."));
      return;
    }

    this.clearTimeout(handshake);

    try {
      const signatureKeyPair = await this.generateSignatureKeyPair();

      handshake.symmetricKey = payload.symmetricKey;
      handshake.remoteSignaturePublicKey = payload.publicKey;
      handshake.localSignaturePublicKey = signatureKeyPair.publicKey;
      handshake.localSignaturePrivateKey = signatureKeyPair.privateKey;

      await this.peerMessageService.send({
        to: from,
        messageId,
        content: {
          event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CONTACT_KEY_EXCHANGE_CONFIRMED,
          payload: {
            publicKey: signatureKeyPair.publicKey,
          },
        },
      });

      this.handshakes.delete(from);
      this.notify();

      this.emit("peer.added", {
        peerId: from,
        symmetricKey: handshake.symmetricKey,
        localSignaturePrivateKey: handshake.localSignaturePrivateKey,
        localSignaturePublicKey: handshake.localSignaturePublicKey,
        remoteSignaturePublicKey: handshake.remoteSignaturePublicKey,
      });
    } catch (error) {
      this.fail(from, error);
    }
  }

  private onKeyExchangeConfirmed(from: string, messageId: string, payload: { publicKey?: unknown }): void {
    const handshake = this.handshakes.get(from);

    if (
      !handshake ||
      handshake.messageId !== messageId ||
      handshake.status !== "waitingConfirmation" ||
      handshake.symmetricKey === undefined ||
      handshake.localSignaturePrivateKey === undefined ||
      handshake.localSignaturePublicKey === undefined
    ) {
      return;
    }

    if (!this.isValidSignaturePublicKey(payload.publicKey)) {
      this.fail(from, new ValidationError("Invalid remote signature public key."));
      return;
    }

    this.clearTimeout(handshake);
    this.handshakes.delete(from);
    this.notify();

    this.emit("peer.added", {
      peerId: from,
      symmetricKey: handshake.symmetricKey,
      localSignaturePrivateKey: handshake.localSignaturePrivateKey,
      localSignaturePublicKey: handshake.localSignaturePublicKey,
      remoteSignaturePublicKey: payload.publicKey,
    });
  }

  private setTimeout(peerId: string, duration: number): void {
    const handshake = this.handshakes.get(peerId);
    if (!handshake) return;

    this.clearTimeout(handshake);

    handshake.timeout = setTimeout(() => {
      this.fail(peerId, new OpenOrbitError("Tempo limite do handshake excedido."));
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
    this.notify();

    this.emit("peer.error", {
      peerId,
      error: error instanceof Error ? error : new OpenOrbitError(String(error), { cause: error }),
    });
  }

  private emit<K extends PeerHandshakeEvent>(event: K, data: PeerHandshakeEventMap[K]): void {
    this.listeners.get(event)?.forEach((callback) => {
      callback(data);
    });
  }

  private notify(): void {
    [...this.changeListeners].forEach((listener) => {
      listener();
    });
  }

  public getStatus(peerId: string): HandshakeStatus | null {
    return this.handshakes.get(peerId)?.status ?? null;
  }

  public async start(peerId: string): Promise<void> {
    if (peerStorageService.getByPublicKey(peerId) !== undefined) {
      throw new AlreadyExistsError("Este peer já está na sua lista de contatos.");
    }

    if (this.handshakes.has(peerId)) {
      throw new AlreadyExistsError("Já existe um convite pendente para este peer.");
    }

    const messageId = crypto.randomUUID();

    const handshake: PeerHandshakeState = {
      messageId,
      status: "outgoingRequest",
    };

    this.handshakes.set(peerId, handshake);
    this.notify();

    this.setTimeout(peerId, PEER_CONSTANT.CONTACT_REQUEST_DECISION_TIMEOUT_MS);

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
    this.notify();

    this.setTimeout(publicKey, PEER_CONSTANT.KEY_EXCHANGE_TIMEOUT_MS);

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
    this.notify();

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
