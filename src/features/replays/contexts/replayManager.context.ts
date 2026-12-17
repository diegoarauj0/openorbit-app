import type { ReplayEntry } from "@/shared/lib/openorbit-client/replay/replay.manager";
import { createContext, useContext } from "react";

export interface InterfaceReplayManagerContextValue {
  addReplay: (props: { name: string; url: string }) => ReplayEntry;
  getReplay: (id: string) => ReplayEntry | undefined;
  removeReplay: (id: string) => boolean;
  hasReplay: (id: string) => boolean;
  retryReplay: (id: string) => void;
  clearReplays: () => void;
  replays: ReplayEntry[];
}

export const ReplayManagerContext = createContext<InterfaceReplayManagerContextValue | null>(null);

export function useReplayManagerContext(): InterfaceReplayManagerContextValue {
  const context = useContext(ReplayManagerContext);

  if (context === null) {
    throw new Error("useReplayManagerContext must be used within ReplayManagerProvider.");
  }

  return context;
}
