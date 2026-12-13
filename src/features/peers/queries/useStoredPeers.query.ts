import { peerStorageService } from "@/features/peers/services/peerStorage.service";
import { useQuery } from "@tanstack/react-query";

export function getStoredPeersQueryKey() {
  return ["peers", "stored"] as const;
}

export function useStoredPeersQuery() {
  return useQuery({
    queryKey: getStoredPeersQueryKey(),
    queryFn: () => peerStorageService.getAll(),
  });
}
