import { getStoredPeersQueryKey } from "@/features/peers/queries/useStoredPeers.query";
import { peerStorageService } from "@/features/peers/services/peerStorage.service";
import type { AddStoredPeerType } from "@/features/peers/types/storedPeer.type";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useAddStoredPeerMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (peer: AddStoredPeerType) => peerStorageService.add(peer),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: getStoredPeersQueryKey() });
    },
  });
}
