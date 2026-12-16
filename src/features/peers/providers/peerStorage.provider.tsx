import { useCallback, useEffect, useSyncExternalStore, type PropsWithChildren } from "react";
import type { AddStoredPeerType } from "@/features/peers/types/storedPeer.type";
import { peerStorageService } from "../services/peerStorage.service";
import { PeerStorageContext } from "../contexts/peerStorage.context";
import { LoggerService } from "@/shared/services/logger.service";

const logger = new LoggerService("PeerStorageProvider");

export function PeerStorageProvider({ children }: PropsWithChildren) {
  const peers = useSyncExternalStore(
    peerStorageService.subscribe,
    peerStorageService.getSnapshot,
    peerStorageService.getServerSnapshot,
  );

  useEffect(() => {
    void peerStorageService.initialize().catch((error) => {
      logger.error("Falha ao inicializar storage de peers.", error);
    });
  }, []);

  const addPeer = useCallback((peer: AddStoredPeerType) => peerStorageService.add(peer), []);
  const removePeer = useCallback((peerId: string) => peerStorageService.remove(peerId), []);
  const clearPeers = useCallback(() => peerStorageService.clear(), []);
  const getPeer = useCallback((peerId: string) => peerStorageService.get(peerId), []);
  const hasPeer = useCallback((peerId: string) => peerStorageService.has(peerId), []);

  return (
    <PeerStorageContext.Provider value={{ addPeer, removePeer, clearPeers, getPeer, hasPeer, peers }}>
      {children}
    </PeerStorageContext.Provider>
  );
}
