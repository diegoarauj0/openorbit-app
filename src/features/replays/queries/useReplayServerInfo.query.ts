import { replayServerService } from "../services/replayServer.service";
import { useQuery } from "@tanstack/react-query";

export function getReplayServerInfoQueryKey(replayUrl: string) {
  return ["replay", "server-info", replayUrl] as const;
}

export function useReplayServerInfoQuery(replayUrl: string) {
  return useQuery({
    queryKey: getReplayServerInfoQueryKey(replayUrl),
    queryFn: () => replayServerService.getServerInfo(replayUrl),
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
}
