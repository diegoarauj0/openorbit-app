import { useSyncExternalStore } from "react";
import { peerStorageService } from "../services/peerStorage.service";
import type { InterfaceStoredPeer } from "../types/storedPeer.type";

export function usePeers(): readonly InterfaceStoredPeer[] {
  return useSyncExternalStore(peerStorageService.subscribe, peerStorageService.getSnapshot, peerStorageService.getServerSnapshot);
}
