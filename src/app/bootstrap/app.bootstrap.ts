import { peerHandshakeBootstrap } from "@/features/peers/bootstrap/peerHandshake.bootstrap";
import { peerChatBootstrap } from "@/features/conversations/bootstrap/peerChat.bootstrap";

export function appBootstrap() {
  peerHandshakeBootstrap();
  peerChatBootstrap();
}
