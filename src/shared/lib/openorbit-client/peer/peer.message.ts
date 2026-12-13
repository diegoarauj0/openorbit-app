import { type ReplayEntry, type ReplayProvider, replayManager } from "../replay/replay.manager.js";
import { OPEN_ORBIT_CONSTANT } from "../openorbit.constant.js";
import { fromHex, toHex } from "@/shared/utils/bytes.util.js";

const MAX_SEEN_MESSAGES = 500;

// Application-level event name carried inside the encrypted/encoded content.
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
  /** Defaults to every replay of the manager. */
  replays?: ReplayEntry[];
  messageId?: string;
  to: string;
}

export interface InterfaceRequestToPeer<PayloadType = unknown> extends InterfaceSendToPeer<PayloadType> {
  /** Event the answer comes back with. Defaults to `content.event`. */
  responseEvent?: PeerMessageEventType;
  timeoutMs?: number;
}

type PeerIncomingContent<PayloadType> = InterfacePeerMessageContent<PayloadType> & { messageId?: string };

export type PeerMessageHandler<PayloadType = unknown> = (message: {
  messageId: string | undefined;
  replay: string;
  from: string;
  event: PeerMessageEventType;
  payload: PayloadType;
}) => void | Promise<void>;

export class PeerMessageService {
  private readonly replayManager: ReplayProvider;

  constructor(replayProvider: ReplayProvider) {
    this.replayManager = replayProvider;
  }

  public async send<PayloadType = unknown>(props: InterfaceSendToPeer<PayloadType>): Promise<string> {
    const { content, messageId = crypto.randomUUID(), replays = this.replayManager.list(), to } = props;

    const encoded = this.encodeContent({ ...content, messageId });

    const activeReplays = replays.filter(
      (replay) => this.replayManager.has(replay.id) && replay.connection.connectionStatus === "connected",
    );

    if (activeReplays.length === 0) {
      throw new Error("No active replay available to reach the peer.");
    }

    const errors: unknown[] = [];

    for (const replay of activeReplays) {
      try {
        await replay.connection.request<InterfacePeerMessageDeliveredData, { to: string; content: string }>({
          receive: OPEN_ORBIT_CONSTANT.EVENT_NAME.ON_MESSAGE_DELIVERED,
          send: {
            event: OPEN_ORBIT_CONSTANT.EVENT_NAME.SEND_MESSAGE,
            payload: { to, content: encoded },
          },
          timeout: OPEN_ORBIT_CONSTANT.REPLAY.REQUEST_TIMEOUT_MS,
        });

        return messageId;
      } catch (err) {
        console.error(err);
        errors.push(err);
      }
    }

    throw new AggregateError(errors, "Unable to communicate with the peer.");
  }

  public on<PayloadType = unknown>(props: {
    event: PeerMessageEventType;
    handler: PeerMessageHandler<PayloadType>;
  }): () => void {
    const { event, handler } = props;

    const seen = new Set<string>();
    const subscriptions = new Map<string, () => void>();

    const attach = (entry: ReplayEntry): void => {
      if (subscriptions.has(entry.id)) return;

      subscriptions.set(
        entry.id,
        entry.connection.on<InterfacePeerMessageReceivedData>({
          event: OPEN_ORBIT_CONSTANT.EVENT_NAME.ON_MESSAGE_RECEIVE,
          callback: async ({ data, replay }) => {
            try {
              const content = this.decodeContent<PeerIncomingContent<PayloadType>>(data.content);

              if (content.event !== event) return;

              const { messageId } = content;

              if (messageId) {
                if (seen.has(messageId)) return;
                this.rememberMessage(seen, messageId);
              }

              await handler({ from: data.from, messageId, replay, event: content.event, payload: content.payload });
            } catch (err) {
              console.error("[PeerMessageService] Failed to handle incoming message", err);
            }
          },
        }),
      );
    };

    const detach = (id: string): void => {
      subscriptions.get(id)?.();
      subscriptions.delete(id);
    };

    this.replayManager.list().forEach(attach);

    // Replays added/removed after the subscription are followed automatically.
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
    props: InterfaceRequestToPeer<PayloadType>,
  ): Promise<ResponseType> {
    const {
      timeoutMs = OPEN_ORBIT_CONSTANT.REPLAY.REQUEST_TIMEOUT_MS,
      responseEvent = props.content.event,
      messageId = crypto.randomUUID(),
      content,
      replays,
      to,
    } = props;

    return new Promise<ResponseType>((resolve, reject) => {
      // oxlint-disable-next-line unicorn/consistent-function-scoping
      let unsubscribe = () => {};

      const finish = (settle: () => void): void => {
        clearTimeout(timer);
        unsubscribe();
        settle();
      };

      const timer = setTimeout(() => finish(() => reject(new Error("Peer request timed out."))), timeoutMs);

      unsubscribe = this.on<ResponseType>({
        event: responseEvent,
        handler: ({ from, messageId: incomingMessageId, payload }) => {
          if (from !== to || incomingMessageId !== messageId) return;

          finish(() => resolve(payload));
        },
      });

      this.send({ replays, to, content, messageId }).catch((error) => finish(() => reject(error)));
    });
  }

  private rememberMessage(seen: Set<string>, id: string): void {
    seen.add(id);

    if (seen.size > MAX_SEEN_MESSAGES) {
      const oldest = seen.values().next().value;
      if (oldest !== undefined) seen.delete(oldest);
    }
  }

  private encodeContent(content: unknown): string {
    const json = JSON.stringify(content);
    return toHex(new TextEncoder().encode(json));
  }

  private decodeContent<PayloadType>(contentHex: string): PayloadType {
    const json = new TextDecoder().decode(fromHex(contentHex));
    return JSON.parse(json) as PayloadType;
  }
}

export const peerMessageService = new PeerMessageService(replayManager);
