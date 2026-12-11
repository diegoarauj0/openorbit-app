import type { ReplayEntry } from "@/shared/lib/openorbit-client/replay.manager";
import { createContext, useContext } from "react";

export const ReplayManagerContext = createContext<{
  add: (props: { id: string; url: string }) => Promise<ReplayEntry>;
  delete: (id: string) => boolean;
  get: (id: string) => ReplayEntry | undefined;
  has: (id: string) => boolean;
  replays: ReplayEntry[];
} | null>(null);

export function useReplayManager() {
  const context = useContext(ReplayManagerContext);

  if (!context) {
    throw new Error("useReplayManager must be used within ReplayManagerProvider");
  }

  return context;
}
