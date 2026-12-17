import { peerHandshakeService, type HandshakeStatus } from "../services/peerHandshake.service";
import { useSyncExternalStore } from "react";

export function usePeerHandshakeStatus(peerId: string): HandshakeStatus | null {
  return useSyncExternalStore(
    peerHandshakeService.subscribe,
    () => peerHandshakeService.getStatus(peerId),
    () => peerHandshakeService.getStatus(peerId),
  );
}
