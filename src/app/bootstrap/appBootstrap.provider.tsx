import type { PropsWithChildren } from "react";
import { usePeerHandshakeBootstrap } from "@/features/peers/hooks/usePeerHandshakeBootstrap.hook";
import { usePeerChatBootstrap } from "@/features/conversations/hooks/usePeerChatBootstrap.hook";

export function AppBootstrapProvider({ children }: PropsWithChildren) {
  usePeerHandshakeBootstrap();
  usePeerChatBootstrap();

  return children;
}
