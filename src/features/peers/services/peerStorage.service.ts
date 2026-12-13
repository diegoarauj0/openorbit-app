import { getOpenOrbitDatabase, OPEN_ORBIT_DATABASE } from "@/shared/openOrbitDatabase";
import type { AddStoredPeerType, InterfaceStoredPeer } from "@/features/peers/types/storedPeer.type";
import type { DBSchema } from "idb";

interface InterfacePeerDatabase extends DBSchema {
  [OPEN_ORBIT_DATABASE.STORE.PEERS]: {
    value: InterfaceStoredPeer;
    key: string;
  };
}

type PeerStorageListener = () => void;

const EMPTY_PEERS: readonly InterfaceStoredPeer[] = Object.freeze([]);

class PeerStorageService {
  private readonly listeners = new Set<PeerStorageListener>();
  private readonly peers = new Map<string, InterfaceStoredPeer>();

  private snapshot: readonly InterfaceStoredPeer[] = EMPTY_PEERS;
  private initializationPromise: Promise<void> | null = null;

  public subscribe = (listener: PeerStorageListener): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  public getSnapshot = (): readonly InterfaceStoredPeer[] => this.snapshot;

  public getServerSnapshot = (): readonly InterfaceStoredPeer[] => EMPTY_PEERS;

  public get(peerId: string): InterfaceStoredPeer | undefined {
    return this.peers.get(peerId);
  }

  public has(peerId: string): boolean {
    return this.peers.has(peerId);
  }

  public initialize(): Promise<void> {
    if (this.initializationPromise === null) {
      this.initializationPromise = this.load().catch((error: unknown) => {
        this.initializationPromise = null;
        throw error;
      });
    }

    return this.initializationPromise;
  }

  public async add(peer: AddStoredPeerType): Promise<InterfaceStoredPeer> {
    const normalizedId = peer.id.trim();
    const normalizedPublicKey = peer.publicKey.trim();

    if (normalizedId.length === 0) {
      throw new Error("Peer id must not be empty.");
    }

    if (normalizedPublicKey.length === 0) {
      throw new Error("Peer public key must not be empty.");
    }

    await this.initialize();

    if (this.peers.has(normalizedId)) {
      throw new Error(`Peer "${normalizedId}" already exists in storage.`);
    }

    const now = new Date().toISOString();
    const normalizedName = peer.name?.trim();

    const storedPeer: InterfaceStoredPeer = {
      id: normalizedId,
      publicKey: normalizedPublicKey,
      name: normalizedName === undefined || normalizedName.length === 0 ? undefined : normalizedName,
      contact: peer.contact,
      createdAt: now,
      updatedAt: now,
    };

    const database = await this.getDatabase();
    await database.add(OPEN_ORBIT_DATABASE.STORE.PEERS, storedPeer);

    this.peers.set(storedPeer.id, storedPeer);
    this.rebuildSnapshot();
    this.notify();

    return storedPeer;
  }

  public async remove(peerId: string): Promise<boolean> {
    const normalizedId = peerId.trim();

    if (normalizedId.length === 0) {
      throw new Error("Peer id must not be empty.");
    }

    await this.initialize();

    if (!this.peers.has(normalizedId)) {
      return false;
    }

    const database = await this.getDatabase();
    await database.delete(OPEN_ORBIT_DATABASE.STORE.PEERS, normalizedId);

    this.peers.delete(normalizedId);
    this.rebuildSnapshot();
    this.notify();

    return true;
  }

  private async load(): Promise<void> {
    const database = await this.getDatabase();
    const storedPeers = await database.getAll(OPEN_ORBIT_DATABASE.STORE.PEERS);

    this.peers.clear();
    storedPeers.forEach((peer) => this.peers.set(peer.id, peer));

    this.rebuildSnapshot();
    this.notify();
  }

  private rebuildSnapshot(): void {
    const peers = [...this.peers.values()];
    this.snapshot = peers.length === 0 ? EMPTY_PEERS : Object.freeze(peers);
  }

  private notify(): void {
    [...this.listeners].forEach((listener) => {
      try {
        listener();
      } catch (error) {
        console.error(error);
      }
    });
  }

  private getDatabase() {
    return getOpenOrbitDatabase<InterfacePeerDatabase>();
  }
}

export const peerStorageService = new PeerStorageService();
