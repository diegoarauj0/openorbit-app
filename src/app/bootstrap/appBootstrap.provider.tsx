import type { PropsWithChildren } from "react";
import { usePeerHandshakeBootstrap } from "@/features/peers/hooks/usePeerHandshakeBootstrap.hook";
import { usePeerChatBootstrap } from "@/features/conversations/hooks/usePeerChatBootstrap.hook";
import { usePeerStorageBootstrap } from "@/features/peers/hooks/usePeerStorageBootstrap.hook";

export function AppBootstrapProvider({ children }: PropsWithChildren) {
  usePeerStorageBootstrap();
  usePeerHandshakeBootstrap();
  usePeerChatBootstrap();

  return children;
}
