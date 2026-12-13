import { useCallback, useEffect, useSyncExternalStore, type PropsWithChildren } from "react";
import type { AddStoredPeerType } from "@/features/peers/types/storedPeer.type";
import { peerStorageService } from "../services/peerStorage.service";
import { PeerStorageContext } from "../contexts/peerStorage.context";

export function PeerStorageProvider({ children }: PropsWithChildren) {
  const peers = useSyncExternalStore(
    peerStorageService.subscribe,
    peerStorageService.getSnapshot,
    peerStorageService.getServerSnapshot,
  );

  useEffect(() => {
    void peerStorageService.initialize().catch(console.error);
  }, []);

  const addPeer = useCallback((peer: AddStoredPeerType) => peerStorageService.add(peer), []);
  const removePeer = useCallback((peerId: string) => peerStorageService.remove(peerId), []);
  const getPeer = useCallback((peerId: string) => peerStorageService.get(peerId), []);
  const hasPeer = useCallback((peerId: string) => peerStorageService.has(peerId), []);

  return (
    <PeerStorageContext.Provider value={{ addPeer, removePeer, getPeer, hasPeer, peers }}>
      {children}
    </PeerStorageContext.Provider>
  );
}
