import { getStoredPeersQueryKey } from "@/features/peers/queries/useStoredPeers.query";
import { peerStorageService } from "@/features/peers/services/peerStorage.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useRemoveStoredPeerMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (peerId: string) => peerStorageService.remove(peerId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: getStoredPeersQueryKey() });
    },
  });
}
