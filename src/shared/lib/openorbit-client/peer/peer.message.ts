import { type ReplayEntry, type ReplayProvider, replayManager } from "../replay/replay.manager.js";
import { ConfigurationError, NotFoundError, OpenOrbitError, ValidationError } from "@/shared/errors";
import { peerRoutingService, type PeerRoutingService } from "./peer.routing.js";
import { OPEN_ORBIT_CONSTANT } from "../openorbit.constant.js";
import { fromHex, toHex } from "@/shared/utils/bytes.util.js";
import { pairKeyService } from "@/shared/services/pairKey.service.js";
import { pairKeyStorageService } from "@/shared/services/pairKeyStorage.service.js";
import { LoggerService } from "@/shared/services/logger.service.js";
import { STORAGE_KEY_CONSTANT } from "@/shared/constants/storageKey.constant.js";
import { PEER_MESSAGE_CONSTANT } from "./constants/peerMessage.constant.js";
import type * as types from "./peer.type.js";

const { EVENT_NAME, REPLAY } = OPEN_ORBIT_CONSTANT;

interface EncryptedPeerEnvelope {
  v: typeof PEER_MESSAGE_CONSTANT.ENCRYPTED_ENVELOPE_VERSION;
  enc: string;
  ct: string;
}

export type PeerRoutingProvider = Pick<
  PeerRoutingService,
  "getReplaysForPeerFromCache" | "findReplaysForPeer" | "clearCache"
>;

export class PeerMessageService {
  private readonly logger = new LoggerService("PeerMessageService");
  private readonly peerRoutingService: PeerRoutingProvider;
  private readonly replayManager: ReplayProvider;

  constructor(replayProvider: ReplayProvider, peerRoutingProvider: PeerRoutingProvider) {
    this.peerRoutingService = peerRoutingProvider;
    this.replayManager = replayProvider;
  }

  public async send<PayloadType = unknown>(props: types.InterfaceSendToPeer<PayloadType>): Promise<string> {
    const { content, messageId = crypto.randomUUID(), to } = props;

    this.logger.debug("Enviando mensagem para peer.", { messageId, event: content.event });
    const encoded = await this.encodeContent({ ...content, messageId }, to);
    const replays = await this.resolveReplaysForPeer(to);

    if (replays.length === 0) {
      this.logger.warn("Nenhum replay ativo encontrado para alcançar o peer.", { messageId, event: content.event });
      throw new NotFoundError("No active replay available to reach the peer.");
    }

    const errors: unknown[] = [];

    for (const replay of replays) {
      try {
        this.logger.verbose("Tentando entrega de mensagem via replay.", { messageId, replayId: replay.id, event: content.event });
        await this.deliverThroughReplay(replay, to, encoded);
        this.logger.success("Mensagem entregue ao replay para encaminhamento.", { messageId, replayId: replay.id, event: content.event });
        return messageId;
      } catch (err) {
        this.logger.warn("Falha ao entregar mensagem via replay.", { messageId, replayId: replay.id, event: content.event, error: err });
        errors.push(err);
      }
    }

    this.peerRoutingService.clearCache(to);

    throw new AggregateError(errors, "Unable to communicate with the peer.");
  }

  public on<PayloadType = unknown>(props: {
    event: types.PeerMessageEventType;
    handler: types.PeerMessageHandler<PayloadType>;
  }): () => void {
    const { event, handler } = props;

    const seen = new Set<string>();

    const subscriptions = new Map<string, () => void>();

    const callback = this.createIncomingCallback<PayloadType>(event, handler, seen);

    const attach = (entry: ReplayEntry): void => {
      if (subscriptions.has(entry.id)) return;

      const unsubscribe = entry.connection.on<types.InterfacePeerMessageReceivedData>({
        event: EVENT_NAME.MESSAGE_RECEIVED,
        callback,
      });

      subscriptions.set(entry.id, unsubscribe);
    };

    const detach = (id: string): void => {
      subscriptions.get(id)?.();
      subscriptions.delete(id);
    };

    this.replayManager.list().forEach(attach);

    const unsubscribeManager = this.replayManager.onChange((type, replayId) => {
      if (type === "removed") return detach(replayId);

      const entry = this.replayManager.get(replayId);
      if (entry) attach(entry);
    });

    return () => {
      unsubscribeManager();
      [...subscriptions.keys()].forEach(detach);
    };
  }

  public request<ResponseType = unknown, PayloadType = unknown>(
    props: types.InterfaceRequestToPeer<PayloadType>,
  ): Promise<ResponseType> {
    const { content, to } = props;

    const responseEvent = props.responseEvent ?? props.content.event;
    const timeoutMs = props.timeoutMs ?? REPLAY.REQUEST_TIMEOUT_MS;
    const messageId = props.messageId ?? crypto.randomUUID();

    return new Promise<ResponseType>((resolve, reject) => {
      // oxlint-disable-next-line unicorn/consistent-function-scoping
      let unsubscribe = () => {};

      const finish = (settle: () => void): void => {
        clearTimeout(timer);
        unsubscribe();
        settle();
      };

      const timer = setTimeout(() => finish(() => reject(new OpenOrbitError("Peer request timed out."))), timeoutMs);

      unsubscribe = this.on<ResponseType>({
        event: responseEvent,
        handler: ({ from, messageId: incomingMessageId, payload }) => {
          const isExpectedResponse = from === to && incomingMessageId === messageId;
          if (!isExpectedResponse) return;

          finish(() => resolve(payload));
        },
      });

      this.send({ to, content, messageId }).catch((error) => finish(() => reject(error)));
    });
  }

  private async deliverThroughReplay(replay: ReplayEntry, to: string, encodedContent: string): Promise<void> {
    await replay.connection.request<types.InterfacePeerMessageDeliveredData, { to: string; content: string }>({
      receive: EVENT_NAME.MESSAGE_DELIVERED,
      send: {
        event: EVENT_NAME.MESSAGE_SEND,
        payload: { to, content: encodedContent },
      },
      timeout: REPLAY.REQUEST_TIMEOUT_MS,
    });
  }

  private async resolveReplaysForPeer(publicKey: string): Promise<ReplayEntry[]> {
    const cached = this.peerRoutingService
      .getReplaysForPeerFromCache(publicKey)
      .filter((replay) => this.isReachable(replay));

    if (cached.length > 0) return cached;

    return this.peerRoutingService.findReplaysForPeer(publicKey);
  }

  private isReachable(replay: ReplayEntry): boolean {
    return replay.connection.connectionStatus === "connected" && replay.auth.authenticateStatus === "authenticated";
  }

  private createIncomingCallback<PayloadType>(
    event: types.PeerMessageEventType,
    handler: types.PeerMessageHandler<PayloadType>,
    seen: Set<string>,
  ) {
    return async (props: { data: types.InterfacePeerMessageReceivedData; replay: string }): Promise<void> => {
      const { data, replay } = props;

      try {
        const content = await this.decodeContent<types.PeerIncomingContent<PayloadType>>(data.content);
        if (content.event !== event) return;

        const { messageId } = content;

        if (messageId) {
          if (seen.has(messageId)) return;
          this.rememberMessage(seen, messageId);
        }

        await handler({ from: data.from, messageId, replay, event: content.event, payload: content.payload });
      } catch (err) {
        this.logger.error("Falha ao processar mensagem recebida de peer.", { replay, from: data.from, error: err });
      }
    };
  }

  private rememberMessage(seen: Set<string>, id: string): void {
    seen.add(id);

    if (seen.size > PEER_MESSAGE_CONSTANT.MAX_SEEN_MESSAGES) {
      const oldest = seen.values().next().value;
      if (oldest !== undefined) seen.delete(oldest);
    }
  }

  private async encodeContent(content: unknown, recipientPublicKeyHex: string): Promise<string> {
    try {
      const json = JSON.stringify(content);
      const plaintext = new TextEncoder().encode(json);
      const { enc, ciphertext } = await pairKeyService.encryptBytes(fromHex(recipientPublicKeyHex), plaintext);
      const envelope: EncryptedPeerEnvelope = {
        v: PEER_MESSAGE_CONSTANT.ENCRYPTED_ENVELOPE_VERSION,
        enc: toHex(enc),
        ct: toHex(ciphertext),
      };

      return toHex(new TextEncoder().encode(JSON.stringify(envelope)));
    } catch (error) {
      this.logger.error("Falha ao criptografar mensagem de saída para peer.", error);
      throw error instanceof Error ? error : new OpenOrbitError(String(error), { cause: error });
    }
  }

  private async decodeContent<PayloadType>(contentHex: string): Promise<PayloadType> {
    try {
      const envelopeJson = new TextDecoder().decode(fromHex(contentHex));
      const envelope = JSON.parse(envelopeJson) as Partial<EncryptedPeerEnvelope>;

      if (
        envelope.v !== PEER_MESSAGE_CONSTANT.ENCRYPTED_ENVELOPE_VERSION ||
        typeof envelope.enc !== "string" ||
        typeof envelope.ct !== "string"
      ) {
        throw new ValidationError("Invalid encrypted peer message envelope.");
      }

      const localPairKey = pairKeyStorageService.get(STORAGE_KEY_CONSTANT.PEER_PAIR_KEY);
      if (localPairKey === null) {
        throw new ConfigurationError("Local peer key pair is not configured for decryption.");
      }

      const plaintext = await pairKeyService.decryptBytes(
        localPairKey.privateKey,
        fromHex(envelope.ct),
        fromHex(envelope.enc),
      );
      const json = new TextDecoder().decode(plaintext);
      return JSON.parse(json) as PayloadType;
    } catch (error) {
      this.logger.error("Falha ao descriptografar mensagem recebida de peer.", error);
      throw error instanceof Error ? error : new OpenOrbitError(String(error), { cause: error });
    }
  }
}

export const peerMessageService = new PeerMessageService(replayManager, peerRoutingService);
