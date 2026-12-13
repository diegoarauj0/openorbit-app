import { getOpenOrbitDatabase, OPEN_ORBIT_DATABASE } from "@/shared/openOrbitDatabase";
import type { AddStoredPeerType, InterfaceStoredPeer } from "@/features/peers/types/storedPeer.type";
import type { DBSchema } from "idb";

interface InterfacePeerDatabase extends DBSchema {
  [OPEN_ORBIT_DATABASE.STORE.PEERS]: {
    value: InterfaceStoredPeer;
    key: string;
  };
}

class PeerStorageService {
  public async getAll(): Promise<InterfaceStoredPeer[]> {
    const database = await this.getDatabase();

    return database.getAll(OPEN_ORBIT_DATABASE.STORE.PEERS);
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

    const database = await this.getDatabase();
    const peerAlreadyExists = (await database.get(OPEN_ORBIT_DATABASE.STORE.PEERS, normalizedId)) !== undefined;

    if (peerAlreadyExists) {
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

    await database.add(OPEN_ORBIT_DATABASE.STORE.PEERS, storedPeer);

    return storedPeer;
  }

  public async remove(peerId: string): Promise<boolean> {
    const normalizedId = peerId.trim();

    if (normalizedId.length === 0) {
      throw new Error("Peer id must not be empty.");
    }

    const database = await this.getDatabase();
    const peerExists = (await database.get(OPEN_ORBIT_DATABASE.STORE.PEERS, normalizedId)) !== undefined;

    if (!peerExists) {
      return false;
    }

    await database.delete(OPEN_ORBIT_DATABASE.STORE.PEERS, normalizedId);

    return true;
  }

  private getDatabase() {
    return getOpenOrbitDatabase<InterfacePeerDatabase>();
  }
}

export const peerStorageService = new PeerStorageService();
