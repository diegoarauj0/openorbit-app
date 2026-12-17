import { useMemo, useSyncExternalStore } from "react";
import { replayManager, type ReplayEntry } from "@/shared/lib/openorbit-client/replay/replay.manager";

export function useReplays(): ReplayEntry[] {
  const snapshot = useSyncExternalStore(replayManager.subscribe, replayManager.getSnapshot, replayManager.getServerSnapshot);

  return useMemo(() => replayManager.list(), [snapshot]);
}
