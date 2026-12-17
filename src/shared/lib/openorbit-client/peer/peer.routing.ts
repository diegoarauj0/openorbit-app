import { replayManager, type ReplayEntry, type ReplayProvider } from "../replay/replay.manager.js";
import { NotFoundError } from "@/shared/errors";
import type { InterfaceFindPeerByPublicKeyResponse } from "./peer.type.js";
import { OPEN_ORBIT_CONSTANT } from "../openorbit.constant.js";
import { LoggerService } from "@/shared/services/logger.service.js";

export class PeerRoutingService {
  private readonly logger = new LoggerService("PeerRoutingService");
  private readonly cache: Map<string, Set<string>> = new Map();
  private readonly replayManager: ReplayProvider;

  constructor(replayProvider: ReplayProvider) {
    this.replayManager = replayProvider;

    this.replayManager.onChange((event, replayId) => {
      if (event === "removed") this.forgetReplay(replayId);
    });
  }

  public getReplaysForPeerFromCache(publicKey: string): ReplayEntry[] {
    const replaysIds = this.cache.get(publicKey) ?? new Set<string>();

    return Array.from(replaysIds)
      .map((id) => this.replayManager.get(id))
      .filter((value): value is ReplayEntry => value !== undefined);
  }

  public clearCache(publicKey: string): void {
    this.cache.delete(publicKey);
    this.logger.verbose("Cache de roteamento do peer limpo.", { publicKey });
  }

  public clearAllCache(): void {
    this.cache.clear();
  }

  public async findReplaysForPeer(publicKey: string): Promise<ReplayEntry[]> {
    const results = await Promise.allSettled(
      this.getReachableReplays().map(async (replay) => ({ replay, exist: await this.hasPeer(replay, publicKey) })),
    );

    const answered = results.filter((result) => result.status === "fulfilled");

    const replays = answered.filter((result) => result.value.exist).map((result) => result.value.replay);

    // If no replay answered at all, keep whatever was cached instead of wiping it.
    if (answered.length > 0) {
      this.cache.set(publicKey, new Set(replays.map((replay) => replay.id)));
    }

    return replays;
  }

  public async findFirstReplayForPeer(publicKey: string): Promise<ReplayEntry | null> {
    try {
      const replay = await Promise.any(
        this.getReachableReplays().map(async (candidate) => {
          if (!(await this.hasPeer(candidate, publicKey))) throw new NotFoundError("Peer not found in this replay.");
          return candidate;
        }),
      );

      const replaysIds = this.cache.get(publicKey) ?? new Set<string>();
      replaysIds.add(replay.id);

      this.cache.set(publicKey, replaysIds);

      return replay;
    } catch {
      return null;
    }
  }

  private async hasPeer(replay: ReplayEntry, publicKey: string): Promise<boolean> {
    const { exist } = await replay.connection.request<InterfaceFindPeerByPublicKeyResponse, { publicKey: string }>({
      send: {
        event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_LOOKUP,
        payload: { publicKey },
      },
      receive: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_LOOKUP_RESULT,
    });

    return exist;
  }

  private getReachableReplays(): ReplayEntry[] {
    return this.replayManager
      .list()
      .filter(
        (replay) =>
          replay.connection.connectionStatus === "connected" && replay.auth.authenticateStatus === "authenticated",
      );
  }

  private forgetReplay(replayId: string): void {
    this.cache.forEach((ids) => ids.delete(replayId));
  }
}

export const peerRoutingService = new PeerRoutingService(replayManager);
