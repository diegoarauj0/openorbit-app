import { useReplayManager } from "../contexts/replayManager.context";
import { useCallback, useSyncExternalStore } from "react";

export function useReplays() {
  const replayManager = useReplayManager();

  const subscribe = useCallback(
    (onStoreChange: () => void) => replayManager.subscribe(onStoreChange),
    [replayManager],
  );

  const getSnapshot = useCallback(() => replayManager.getSnapshot(), [replayManager]);

  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
