import { ReplayManagerProvider } from "@/features/replays/providers/replayManager.provider";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { PeerPairKeyProvider } from "@/features/auth/providers/peerPairKey.provider";
import { PeerStorageProvider } from "@/features/peers/providers/peerStorage.provider";
import { QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "styled-components";
import type { PropsWithChildren } from "react";
import { queryClient } from "../queryClient";
import { theme } from "@/app/token.theme";

export function AppProvider({ children }: PropsWithChildren) {
  return (
    <QueryClientProvider client={queryClient}>
      <PeerStorageProvider>
        <PeerPairKeyProvider>
          <ReplayManagerProvider>
            <ThemeProvider theme={theme}>{children}</ThemeProvider>
          </ReplayManagerProvider>
        </PeerPairKeyProvider>
      </PeerStorageProvider>

      {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
    </QueryClientProvider>
  );
}
