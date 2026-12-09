import { ReplayManagerProvider } from "@/features/replays/providers/replayManger.provider";
import { PeerPairKeyProvider } from "@/features/auth/providers/peerPairKey.provider";
import { ThemeProvider } from "styled-components";
import type { PropsWithChildren } from "react";
import { theme } from "@/app/token.theme";

export function AppProvider({ children }: PropsWithChildren) {
  return (
    <PeerPairKeyProvider>
      <ReplayManagerProvider>
        <ThemeProvider theme={theme}>{children}</ThemeProvider>
      </ReplayManagerProvider>
    </PeerPairKeyProvider>
  );
}
