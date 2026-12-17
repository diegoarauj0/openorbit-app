import { ReplayConnection } from "./replay.connection.js";
import { AlreadyExistsError } from "@/shared/errors";
import { ReplayAuth } from "./replay.auth.js";
import type * as types from "./replay.type.js";
import { LoggerService } from "@/shared/services/logger.service.js";

export type { KeyPair, ReplayManagerEvent, ReplayManagerListener } from "./replay.type.js";

export interface ReplayEntry {
  readonly connection: ReplayConnection;
  readonly auth: ReplayAuth;
  readonly url: string;
  readonly id: string;
  readonly name: string;
}

export type ReplaySnapshot = Readonly<types.InterfaceReplaySnapshot>;

interface InternalEntry extends ReplayEntry {
  snapshot: ReplaySnapshot;
  authPromise: Promise<void> | null;
  cleanups: Array<() => void>;
  removed: boolean;
}

const EMPTY_SNAPSHOT: readonly ReplaySnapshot[] = Object.freeze([]);

class ReplayManager {
  private readonly logger = new LoggerService("ReplayManager");
  private readonly eventListeners = new Set<types.ReplayManagerListener>();
  private readonly storeListeners = new Set<types.CallbackType>();

  private readonly replays = new Map<string, InternalEntry>();

  private snapshot: readonly ReplaySnapshot[] = EMPTY_SNAPSHOT;
  private keyPair: types.KeyPair | null = null;

  constructor(keyPair: types.KeyPair | null = null) {
    this.keyPair = keyPair;
  }

  public get size(): number {
    return this.replays.size;
  }

  public subscribe = (listener: types.CallbackType): types.CallbackType => {
    this.storeListeners.add(listener);
    return () => this.storeListeners.delete(listener);
  };

  public getSnapshot = (): readonly ReplaySnapshot[] => this.snapshot;

  public getServerSnapshot = (): readonly ReplaySnapshot[] => EMPTY_SNAPSHOT;

  public getReplaySnapshot = (id: string): ReplaySnapshot | null => this.replays.get(id)?.snapshot ?? null;

  public has(id: string): boolean {
    return this.replays.has(id);
  }

  public get(id: string): ReplayEntry | undefined {
    return this.replays.get(id);
  }

  public list(): ReplayEntry[] {
    return [...this.replays.values()];
  }

  public onChange(callback: types.ReplayManagerListener): types.CallbackType {
    this.eventListeners.add(callback);
    return () => this.eventListeners.delete(callback);
  }

  public create({ id, name, url }: { id: string; name: string; url: string }): ReplayEntry {
    if (this.replays.has(id)) {
      throw new AlreadyExistsError(`Replay "${id}" already exists.`);
    }

    if ([...this.replays.values()].some((replay) => replay.url === url)) {
      throw new AlreadyExistsError(`Replay "${url}" already exists.`);
    }

    this.logger.debug("Criando replay.", { id, name, url });
    const connection = new ReplayConnection(url, id);
    const auth = new ReplayAuth(connection);

    const entry: InternalEntry = {
      snapshot: this.buildSnapshot(id, name, url, connection, auth),
      authPromise: null,
      removed: false,
      cleanups: [],
      connection,
      auth,
      url,
      id,
      name,
    };

    this.replays.set(id, entry);

    entry.cleanups.push(
      connection.onChangeConnectionStatus(() => this.refresh(entry)),
      auth.onChangeAuthenticateStatus(() => this.refresh(entry)),

      connection.onConnect(() => void this.authenticate(id)),
      connection.onDisconnect(() => this.teardown(entry, { sendLogout: false })),
    );

    this.rebuildSnapshot();
    this.emit("added", id);
    this.notify();
    this.logger.success("Replay adicionado ao gerenciador.", { id, name, url });

    return entry;
  }

  public clearKeyPair(): void {
    if (this.keyPair === null) return;

    this.logger.debug("Limpando key pair do gerenciador de replays.");
    this.keyPair = null;

    this.replays.forEach((entry) => {
      if (entry.connection.connectionStatus === "connected") entry.auth.logout();
    });
  }

  public delete(id: string): boolean {
    const entry = this.replays.get(id);
    if (!entry) return false;

    this.logger.debug("Removendo replay.", { id });
    this.teardown(entry, { sendLogout: true });
    return true;
  }

  public destroy(): void {
    [...this.replays.keys()].forEach((id) => this.delete(id));
  }

  public async updateKeyPair(keys: types.KeyPair): Promise<void> {
    this.logger.debug("Atualizando key pair dos replays.", { replayCount: this.replays.size });
    await Promise.all([...this.replays.values()].map((entry) => entry.authPromise?.catch(() => undefined)));

    this.keyPair = keys;

    await Promise.all(
      [...this.replays.values()].map(async (entry) => {
        if (entry.removed || entry.connection.connectionStatus !== "connected") return;

        if (entry.auth.authenticateStatus === "authenticated") {
          entry.auth.logout();
        }

        await this.authenticate(entry.id);
      }),
    );
  }

  public authenticate(id: string): Promise<void> {
    const entry = this.replays.get(id);
    if (!entry || entry.removed) return Promise.resolve();

    if (entry.authPromise) return entry.authPromise;

    const run = async (): Promise<void> => {
      const keyPair = this.keyPair;

      if (!keyPair) {
        return entry.auth.reset();
      }

      await entry.auth.authenticate(keyPair);

      if (this.keyPair !== keyPair && !entry.removed && entry.connection.connectionStatus === "connected") {
        entry.auth.logout();
      }
    };

    entry.authPromise = run().finally(() => {
      entry.authPromise = null;
    });

    return entry.authPromise;
  }

  public logout(id: string): void {
    const entry = this.replays.get(id);
    if (!entry || entry.connection.connectionStatus !== "connected") return;

    entry.auth.logout();
  }

  public retry(id: string): void {
    const entry = this.replays.get(id);
    if (!entry || entry.removed) return;

    this.logger.debug("Solicitando retry do replay.", { id });
    entry.connection.retry();
  }

  private teardown(entry: InternalEntry, { sendLogout }: { sendLogout: boolean }): void {
    if (entry.removed) return;
    entry.removed = true;

    this.replays.delete(entry.id);

    entry.cleanups.forEach((cleanup) => cleanup());
    entry.cleanups.length = 0;

    if (sendLogout && entry.connection.connectionStatus === "connected") {
      try {
        entry.auth.logout();
      } catch (err) {
        this.logger.warn("Falha ao enviar logout durante teardown do replay.", { id: entry.id, error: err });
      }
    }

    entry.auth.dispose();
    entry.connection.close();

    this.rebuildSnapshot();
    this.emit("removed", entry.id);
    this.notify();
    this.logger.debug("Replay removido do gerenciador.", { id: entry.id, sendLogout });
  }

  private buildSnapshot(
    id: string,
    name: string,
    url: string,
    connection: ReplayConnection,
    auth: ReplayAuth,
  ): ReplaySnapshot {
    return {
      id,
      name,
      url,
      connectionStatus: connection.connectionStatus,
      authenticateStatus: auth.authenticateStatus,
    };
  }

  private refresh(entry: InternalEntry): void {
    if (entry.removed) return;

    const connectionStatus = entry.connection.connectionStatus;
    const authenticateStatus = entry.auth.authenticateStatus;

    const prev = entry.snapshot;
    if (prev.connectionStatus === connectionStatus && prev.authenticateStatus === authenticateStatus) return;

    entry.snapshot = { id: entry.id, name: entry.name, url: entry.url, connectionStatus, authenticateStatus };

    this.rebuildSnapshot();
    this.notify();
  }

  private rebuildSnapshot(): void {
    const next = [...this.replays.values()].map((entry) => entry.snapshot);
    this.snapshot = next.length === 0 ? EMPTY_SNAPSHOT : Object.freeze(next);
  }

  private notify(): void {
    [...this.storeListeners].forEach((listener) => {
      try {
        listener();
      } catch (err) {
        this.logger.error("Erro em listener de snapshot do ReplayManager.", err);
      }
    });
  }

  private emit(event: types.ReplayManagerEvent, id: string): void {
    [...this.eventListeners].forEach((callback) => {
      try {
        callback(event, id);
      } catch (err) {
        this.logger.error("Erro em listener de eventos do ReplayManager.", { event, id, error: err });
      }
    });
  }
}

export type ReplayManagerType = ReplayManager;

export type ReplayProvider = Pick<ReplayManagerType, "list" | "get" | "has" | "onChange">;

export const replayManager = new ReplayManager(null);
