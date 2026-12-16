import { useEffect } from "react";
import { peerChatBootstrap } from "../bootstrap/peerChat.bootstrap";

export function usePeerChatBootstrap(): void {
  useEffect(() => {
    return peerChatBootstrap();
  }, []);
}
