import { OPEN_ORBIT_CONSTANT } from "@/shared/lib/openorbit-client/openorbit.constant";
import { useReplayManager } from "@/features/replays/contexts/replayManager.context";
import type { FindAllPeersResponseType } from "@/features/peers/types/peer.type";
import { useInfiniteQuery } from "@tanstack/react-query";

const PEERS_PAGE_SIZE = 10;

export function peerQueryKey(replay: string | null) {
  return ["replay", replay, "peers"];
}

export function usePeersByReplayQuery(replay: string | null) {
  const replayManager = useReplayManager();

  return useInfiniteQuery({
    enabled: replay !== null && replayManager.has(replay),
    queryKey: peerQueryKey(replay),
    initialPageParam: 0,
    queryFn: async ({ pageParam }) => {
      const replayConnection = replay === null ? undefined : replayManager.get(replay)?.connection;

      if (replayConnection === undefined) {
        throw new Error(`Replay "${replay}" not found.`);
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
