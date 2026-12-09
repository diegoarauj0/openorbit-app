import { createContext, useContext } from "react";
import type { ReplayManagerService } from "../services/replayManager.service.js";

export const ReplayManagerContext = createContext<ReplayManagerService | null>(null);

export function useReplayManager() {
  const context = useContext(ReplayManagerContext);

  if (!context) {
    throw new Error("useReplayManager must be used within ReplayManagerProvider");
  }

  return context;
}
