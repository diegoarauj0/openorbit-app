import { ReplayConnection } from "./replay.connection.js";
import { ReplayAuth } from "./replay.auth.js";
import * as types from "./replay.type.js";

export interface KeyPair {
  privateKey: string;
  publicKey: string;
}

export interface ReplayEntry {
  readonly connection: ReplayConnection;
  readonly auth: ReplayAuth;
  readonly url: string;
  readonly id: string;
}

export interface ReplaySnapshot {
  readonly id: string;
  readonly url: string;
  readonly connectionStatus: types.ConnectionStatusType;
  readonly authenticateStatus: types.AuthenticateStatusType;
}

export interface InternalEntry extends ReplayEntry {
  snapshot: ReplaySnapshot;
  authPromise: Promise<void> | null;
  cleanups: Array<() => void>;
  removed: boolean;
}

export type ReplayManagerEvent = "added" | "removed";
export type ReplayManagerListener = (event: ReplayManagerEvent, replayId: string) => void;

const EMPTY_SNAPSHOT: readonly ReplaySnapshot[] = Object.freeze([]);

export class ReplayManager {
  private readonly eventListeners = new Set<ReplayManagerListener>();
  private readonly storeListeners = new Set<types.CallbackType>();

  private readonly replays = new Map<string, InternalEntry>();

  private snapshot: readonly ReplaySnapshot[] = EMPTY_SNAPSHOT;
  private keyPair: KeyPair | null = null;

  constructor(keyPair: KeyPair | null) {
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

  public onChange(callback: ReplayManagerListener): types.CallbackType {
    this.eventListeners.add(callback);
    return () => this.eventListeners.delete(callback);
  }

  public async create({ id, url }: { id: string; url: string }): Promise<ReplayEntry> {
    if (this.replays.has(id)) {
      throw new Error(`Replay "${id}" already exists.`);
    }

    if (Array.from(this.replays.values()).filter((replay) => replay.url === url)[0] !== undefined) {
      throw new Error(`Replay "${url}" already exists.`);
    }

    const connection = new ReplayConnection(url, id);
    const auth = new ReplayAuth(connection);

    const snapshot = {
      connectionStatus: connection.connectionStatus,
      authenticateStatus: auth.authenticateStatus,
      url,
      id,
    };

    const entry: InternalEntry = {
      authPromise: null,
      removed: false,
      cleanups: [],
      connection,
      snapshot,
      auth,
      url,
      id,
    };

    this.replays.set(id, entry);

    entry.cleanups.push(connection.onChangeConnectionStatus(() => this.refresh(entry)));
    entry.cleanups.push(auth.onChangeAuthenticateStatus(() => this.refresh(entry)));

    entry.cleanups.push(connection.onConnect(() => void this.authenticate(id)));
    entry.cleanups.push(connection.onDisconnect(() => void this.handleDisconnect(id)));

    this.rebuildSnapshot();
    this.emit("added", id);
    this.notify();

    if (!entry.removed && entry.connection.connectionStatus === "connected") {
      await this.authenticate(id);
    }

    return entry;
  }

  public clearKeyPair(): void {
    if (this.keyPair === null) return;

    this.keyPair = null;

    this.replays.forEach((entry) => {
      if (entry.connection.connectionStatus === "connected") entry.auth.logout();
    });
  }

  public delete(id: string): boolean {
    const entry = this.replays.get(id);
    if (!entry) return false;

    this.teardown(entry, { sendLogout: true });
    return true;
  }

  public destroy(): void {
    [...this.replays.keys()].forEach((id) => this.delete(id));
  }

  public loadKeyPair(keys: KeyPair): void {
    this.keyPair = keys;
  }

  public async updateKeyPair(keys: KeyPair): Promise<void> {
    const entries = [...this.replays.values()];

    await Promise.all(entries.map((entry) => entry.authPromise?.catch(() => undefined)));

    this.keyPair = keys;

    await Promise.all(
      entries.map(async (entry) => {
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
      if (!keyPair) return;

      await entry.auth.authenticate(keyPair);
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

  private handleDisconnect(id: string): void {
    const entry = this.replays.get(id);
    if (!entry) return;

    this.teardown(entry, { sendLogout: false });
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
        console.warn(err);
      }
    }

    entry.connection.close();

    this.rebuildSnapshot();
    this.emit("removed", entry.id);
    this.notify();
  }

  private refresh(entry: InternalEntry): void {
    if (entry.removed) return;

    const connectionStatus = entry.connection.connectionStatus;
    const authenticateStatus = entry.auth.authenticateStatus;

    const prev = entry.snapshot;
    if (prev.connectionStatus === connectionStatus && prev.authenticateStatus === authenticateStatus) return;

    entry.snapshot = { id: entry.id, url: entry.url, connectionStatus, authenticateStatus };

    this.rebuildSnapshot();
    this.notify();
  }

  private rebuildSnapshot(): void {
    const next = [...this.replays.values()].map((entry) => entry.snapshot);
    this.snapshot = next.length === 0 ? EMPTY_SNAPSHOT : Object.freeze(next);
  }

  private notify(): void {
    this.storeListeners.forEach((listener) => {
      try {
        listener();
      } catch (err) {
        console.error(err);
      }
    });
  }

  private emit(event: ReplayManagerEvent, id: string): void {
    this.eventListeners.forEach((callback) => {
      try {
        callback(event, id);
      } catch (err) {
        console.error(err);
      }
    });
  }
}
