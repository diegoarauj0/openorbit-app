import { OPEN_ORBIT_CONSTANT } from "@/shared/lib/openorbit-client/openorbit.constant";
import { useReplayManagerContext } from "@/features/replays/contexts/replayManager.context";
import type { FindAllPeersResponseType } from "@/features/peers/types/peer.type";
import { useInfiniteQuery } from "@tanstack/react-query";

const PEERS_PAGE_SIZE = 10;

export function getPeersByReplayQueryKey(replayId: string | null) {
  return ["replay", replayId, "peers"] as const;
}

export function usePeersByReplayQuery(replayId: string | null) {
  const { getReplay, hasReplay } = useReplayManagerContext();

  return useInfiniteQuery({
    enabled: replayId !== null && hasReplay(replayId),
    queryKey: getPeersByReplayQueryKey(replayId),
    initialPageParam: 0,
    queryFn: async ({ pageParam }) => {
      const replayConnection = replayId === null ? undefined : getReplay(replayId)?.connection;

      if (replayConnection === undefined) {
        throw new Error(`Replay "${replayId}" not found.`);
      }

      return replayConnection.request<FindAllPeersResponseType, { start: number; limit: number }>({
        send: {
          event: OPEN_ORBIT_CONSTANT.EVENT_NAME.FIND_ALL_PEERS,
          payload: { start: pageParam, limit: PEERS_PAGE_SIZE },
        },
        receive: OPEN_ORBIT_CONSTANT.EVENT_NAME.ON_FIND_ALL_PEERS,
      });
    },
    getNextPageParam: (lastPage) => {
      if (lastPage.peers.length < PEERS_PAGE_SIZE) return undefined;
      return lastPage.start + lastPage.peers.length;
    },
  });
}
