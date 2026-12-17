import { getOpenOrbitDatabase, OPEN_ORBIT_DATABASE } from "@/shared/openOrbitDatabase";
import { AlreadyExistsError, ValidationError } from "@/shared/errors";
import type { AddStoredPeerType, InterfaceStoredPeer } from "@/features/peers/types/storedPeer.type";
import { LoggerService } from "@/shared/services/logger.service";
import { PEER_CONSTANT } from "@/features/peers/constants/peer.constant";
import { isHex } from "@/shared/utils/bytes.util";

type PeerStorageListener = () => void;

const EMPTY_PEERS: readonly InterfaceStoredPeer[] = Object.freeze([]);

/**
 * MVP decision: peer secrets (symmetric/signature keys) are stored locally in IndexedDB without at-rest encryption.
 */
class PeerStorageService {
  private readonly logger = new LoggerService("PeerStorageService");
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

  public getByPublicKey(publicKey: string): InterfaceStoredPeer | undefined {
    const normalizedPublicKey = publicKey.trim();

    if (normalizedPublicKey.length === 0) {
      return undefined;
    }

    return this.snapshot.find((peer) => peer.publicKey === normalizedPublicKey);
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
    const normalizedSymmetricKey = peer.symmetricKey?.trim();
    const normalizedLocalSignaturePrivateKey = peer.localSignaturePrivateKey?.trim();
    const normalizedLocalSignaturePublicKey = peer.localSignaturePublicKey?.trim();
    const normalizedRemoteSignaturePublicKey = peer.remoteSignaturePublicKey?.trim();

    if (normalizedId.length === 0) {
      throw new ValidationError("Peer id must not be empty.");
    }

    if (normalizedPublicKey.length === 0) {
      throw new ValidationError("Peer public key must not be empty.");
    }

    if (
      normalizedSymmetricKey !== undefined &&
      (!isHex(normalizedSymmetricKey) || normalizedSymmetricKey.length !== PEER_CONSTANT.SYMMETRIC_KEY_LENGTH_BYTES * 2)
    ) {
      throw new ValidationError("Peer symmetric key must be a 32-byte hexadecimal string.");
    }

    if (normalizedLocalSignaturePrivateKey !== undefined && !isHex(normalizedLocalSignaturePrivateKey)) {
      throw new ValidationError("Peer local signature private key must be a hexadecimal string.");
    }

    if (normalizedLocalSignaturePublicKey !== undefined && !isHex(normalizedLocalSignaturePublicKey)) {
      throw new ValidationError("Peer local signature public key must be a hexadecimal string.");
    }

    if (normalizedRemoteSignaturePublicKey !== undefined && !isHex(normalizedRemoteSignaturePublicKey)) {
      throw new ValidationError("Peer remote signature public key must be a hexadecimal string.");
    }

    await this.initialize();

    if (this.peers.has(normalizedId)) {
      throw new AlreadyExistsError(`Peer "${normalizedId}" already exists in storage.`);
    }

    const now = new Date().toISOString();
    const normalizedName = peer.name?.trim();

    const storedPeer: InterfaceStoredPeer = {
      id: normalizedId,
      publicKey: normalizedPublicKey,
      name: normalizedName === undefined || normalizedName.length === 0 ? undefined : normalizedName,
      symmetricKey: normalizedSymmetricKey,
      localSignaturePrivateKey: normalizedLocalSignaturePrivateKey,
      localSignaturePublicKey: normalizedLocalSignaturePublicKey,
      remoteSignaturePublicKey: normalizedRemoteSignaturePublicKey,
      contact: peer.contact,
      createdAt: now,
      updatedAt: now,
    };

    const database = await this.getDatabase();
    await database.add(OPEN_ORBIT_DATABASE.STORE.PEERS, storedPeer);

    this.peers.set(storedPeer.id, storedPeer);
    this.rebuildSnapshot();
    this.notify();
    this.logger.debug("Peer salvo no storage.", { peerId: storedPeer.id, contact: storedPeer.contact });

    return storedPeer;
  }

  public async remove(peerId: string): Promise<boolean> {
    const normalizedId = peerId.trim();

    if (normalizedId.length === 0) {
      throw new ValidationError("Peer id must not be empty.");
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
    this.logger.debug("Peer removido do storage.", { peerId: normalizedId });

    return true;
  }

  public async clear(): Promise<void> {
    const database = await this.getDatabase();
    await database.clear(OPEN_ORBIT_DATABASE.STORE.PEERS);

    this.peers.clear();
    this.rebuildSnapshot();
    this.notify();
    this.logger.debug("Storage de peers limpo.");
  }

  private async load(): Promise<void> {
    const database = await this.getDatabase();
    const storedPeers = await database.getAll(OPEN_ORBIT_DATABASE.STORE.PEERS);

    this.peers.clear();
    storedPeers.forEach((peer) => this.peers.set(peer.id, peer));

    this.rebuildSnapshot();
    this.notify();
    this.logger.debug("Peers carregados do storage.", { count: storedPeers.length });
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
        this.logger.error("Erro em listener do PeerStorageService.", error);
      }
    });
  }

  private getDatabase() {
    return getOpenOrbitDatabase();
  }
}

export const peerStorageService = new PeerStorageService();
