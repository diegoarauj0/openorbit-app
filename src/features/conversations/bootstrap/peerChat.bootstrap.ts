import { peerMessageService } from "@/shared/lib/openorbit-client/peer/peer.message";
import { OPEN_ORBIT_CONSTANT } from "@/shared/lib/openorbit-client/openorbit.constant";
import { peerStorageService } from "@/features/peers/services/peerStorage.service";
import { queryClient } from "@/app/queryClient";
import { conversationMessageService } from "../services/conversationMessage.service";

export function peerChatBootstrap(): void {
  peerMessageService.on<unknown>({
    event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CHAT_MESSAGE,
    handler: async ({ from, messageId, payload }) => {
      const peer = peerStorageService.getByPublicKey(from);

      if (peer === undefined) {
        console.warn("[PeerChatBootstrap] Ignoring chat message from unknown peer.", {
          from,
          messageId,
        });
        return;
      }

      const symmetricKey = peer.symmetricKey?.trim();
      const remoteSignaturePublicKey = peer.remoteSignaturePublicKey?.trim();

      if (symmetricKey === undefined || symmetricKey.length === 0) {
        console.warn("[PeerChatBootstrap] Ignoring chat message because peer has no symmetric key.", {
          from,
          peerId: peer.id,
          messageId,
        });
        return;
      }

      if (remoteSignaturePublicKey === undefined || remoteSignaturePublicKey.length === 0) {
        console.warn("[PeerChatBootstrap] Ignoring chat message because peer has no remote signature public key.", {
          from,
          peerId: peer.id,
          messageId,
        });
        return;
      }

      try {
        const storedMessage = await conversationMessageService.receiveMessage(payload, from, symmetricKey, remoteSignaturePublicKey);

        await queryClient.invalidateQueries({
          queryKey: ["conversation-messages", storedMessage.conversationId],
        });
      } catch (error) {
        console.warn("[PeerChatBootstrap] Ignoring invalid incoming chat message.", {
          from,
          messageId,
          error: error instanceof Error ? error.message : String(error),
          payload,
        });
      }
    },
  });
}
