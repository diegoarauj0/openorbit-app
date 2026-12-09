import { ReplayService } from "./replay.service.js";
import { ReplayAuthService } from "./replayAuth.service.js";
import type { InterfaceReplaySnapshot } from "../types/replay.type.js";

interface InterfaceReplayManagerOptions {
  publicKey: string;
  privateKey: string;
}

interface InterfaceReplayInstance {
  connection: ReplayService;
  authentication: ReplayAuthService;
  unsubscribeConnection: () => void;
}

type ReplayManagerListener = () => void;

export class ReplayManagerService {
  private readonly instances = new Map<string, InterfaceReplayInstance>();
  private readonly listeners = new Set<ReplayManagerListener>();

  private keys: InterfaceReplayManagerOptions;
  private keyUpdateVersion = 0;

  private snapshot: InterfaceReplaySnapshot[] = [];

  constructor(keys: InterfaceReplayManagerOptions) {
    this.keys = keys;
  }

  public subscribe = (listener: ReplayManagerListener): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  public getSnapshot = (): InterfaceReplaySnapshot[] => {
    return this.snapshot;
  };

  private notify(): void {
    this.snapshot = Array.from(this.instances.entries()).map(([id, instance]) => ({
      id,
      url: instance.connection.url,
      connectionStatus: instance.connection.connectionStatus,
      authenticateStatus: instance.authentication.authenticateStatus,
    }));

    this.listeners.forEach((listener) => listener());
  }

  public has(id: string): boolean {
    return this.instances.has(id);
  }

  public add(url: string, id: string): ReplayService {
    if (this.instances.has(id)) {
      throw new Error(`Replay already exists: ${id}`);
    }

    const connection = new ReplayService(url, id);
    const authentication = new ReplayAuthService(connection, this.notify.bind(this));

    const unsubscribeConnection = connection.subscribeStatus(this.notify.bind(this));

    this.instances.set(id, { connection, authentication, unsubscribeConnection });

    this.notify();

    void authentication.authenticate(this.keys);

    return connection;
  }

  public remove(id: string): boolean {
    const instance = this.instances.get(id);

    if (!instance) return false;

    if (instance.authentication.authenticateStatus !== "unauthenticated") {
      instance.authentication.logout();
    }

    instance.unsubscribeConnection();
    instance.connection.close();

    this.instances.delete(id);

    this.notify();

    return true;
  }

  public get(id: string): ReplayService | undefined {
    return this.instances.get(id)?.connection;
  }

  public getAll(): ReplayService[] {
    return Array.from(this.instances.values()).map(({ connection }) => connection);
  }

  public async authenticateAll(): Promise<void> {
    await Promise.all(
      Array.from(this.instances.values()).map(({ authentication }) => authentication.authenticate(this.keys)),
    );
  }

  public async updateKeys(keys: InterfaceReplayManagerOptions): Promise<void> {
    if (this.keys.publicKey === keys.publicKey && this.keys.privateKey === keys.privateKey) {
      return;
    }

    this.keys = keys;

    const updateVersion = ++this.keyUpdateVersion;

    const instances = Array.from(this.instances.values());

    await Promise.all(instances.map(({ authentication }) => authentication.logout()));

    if (updateVersion !== this.keyUpdateVersion) return;

    await this.authenticateAll();
  }

  public closeAll(): void {
    this.keyUpdateVersion++;

    for (const { connection, unsubscribeConnection } of this.instances.values()) {
      unsubscribeConnection();
      connection.close();
    }

    this.instances.clear();
    this.notify();
  }
}
