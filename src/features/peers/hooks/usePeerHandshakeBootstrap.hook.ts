import { useEffect } from "react";
import { peerHandshakeBootstrap } from "../bootstrap/peerHandshake.bootstrap";

export function usePeerHandshakeBootstrap(): void {
  useEffect(() => {
    return peerHandshakeBootstrap();
  }, []);
}
