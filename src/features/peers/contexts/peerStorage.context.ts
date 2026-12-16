import type { AddStoredPeerType, InterfaceStoredPeer } from "@/features/peers/types/storedPeer.type";
import { createContext, useContext } from "react";

export interface InterfacePeerStorageContextValue {
  addPeer: (peer: AddStoredPeerType) => Promise<InterfaceStoredPeer>;
  removePeer: (peerId: string) => Promise<boolean>;
  clearPeers: () => Promise<void>;
  getPeer: (peerId: string) => InterfaceStoredPeer | undefined;
  hasPeer: (peerId: string) => boolean;
  peers: readonly InterfaceStoredPeer[];
}

export const PeerStorageContext = createContext<InterfacePeerStorageContextValue | null>(null);

export function usePeerStorageContext(): InterfacePeerStorageContextValue {
  const context = useContext(PeerStorageContext);

  if (context === null) {
    throw new Error("usePeerStorageContext must be used within PeerStorageProvider.");
  }

  return context;
}
