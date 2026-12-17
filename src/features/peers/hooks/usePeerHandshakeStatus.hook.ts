import { peerHandshakeService, type HandshakeStatus } from "../services/peerHandshake.service";
import { useCallback, useSyncExternalStore } from "react";

export function usePeerHandshakeStatus(peerId: string): HandshakeStatus | null {
  const getSnapshot = useCallback(() => peerHandshakeService.getStatus(peerId), [peerId]);

  return useSyncExternalStore(peerHandshakeService.subscribe, getSnapshot, getSnapshot);
}
