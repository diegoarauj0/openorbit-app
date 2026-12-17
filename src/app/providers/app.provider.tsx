import { ReplayManagerProvider } from "@/features/replays/providers/replayManager.provider";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { PeerPairKeyProvider } from "@/features/auth/providers/peerPairKey.provider";
import { QueryClientProvider } from "@tanstack/react-query";
import { ThemeModeProvider } from "@/app/providers/themeMode.provider";
import type { PropsWithChildren } from "react";
import { queryClient } from "../queryClient";

export function AppProvider({ children }: PropsWithChildren) {
  return (
    <QueryClientProvider client={queryClient}>
      <PeerPairKeyProvider>
        <ReplayManagerProvider>
          <ThemeModeProvider>{children}</ThemeModeProvider>
        </ReplayManagerProvider>
      </PeerPairKeyProvider>

      {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
    </QueryClientProvider>
  );
}
