import { peerMessageService } from "@/shared/lib/openorbit-client/peer/peer.message";
import { OPEN_ORBIT_CONSTANT } from "@/shared/lib/openorbit-client/openorbit.constant";
import { peerStorageService } from "@/features/peers/services/peerStorage.service";
import { queryClient } from "@/app/queryClient";
import { conversationMessageService } from "../services/conversationMessage.service";
import { conversationSyncService } from "../services/conversationSync.service";

function getPeerSecurityContext(from: string): { symmetricKey: string; remoteSignaturePublicKey: string } | null {
  const peer = peerStorageService.getByPublicKey(from);

  if (peer === undefined) {
    console.warn("[PeerChatBootstrap] Ignoring chat message from unknown peer.", { from });
    return null;
  }

  const symmetricKey = peer.symmetricKey?.trim();
  const remoteSignaturePublicKey = peer.remoteSignaturePublicKey?.trim();

  if (symmetricKey === undefined || symmetricKey.length === 0) {
    console.warn("[PeerChatBootstrap] Ignoring chat message because peer has no symmetric key.", {
      from,
      peerId: peer.id,
    });
    return null;
  }

  if (remoteSignaturePublicKey === undefined || remoteSignaturePublicKey.length === 0) {
    console.warn("[PeerChatBootstrap] Ignoring chat message because peer has no remote signature public key.", {
      from,
      peerId: peer.id,
    });
    return null;
  }

  return { symmetricKey, remoteSignaturePublicKey };
}

export function peerChatBootstrap(): () => void {
  const unsubscribes: Array<() => void> = [];

  unsubscribes.push(
    peerMessageService.on<unknown>({
      event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CHAT_MESSAGE,
      handler: async ({ from, messageId, payload }) => {
        const securityContext = getPeerSecurityContext(from);
        if (securityContext === null) return;

        try {
          const expectedConversationId = conversationMessageService.getConversationIdForPeer(from);
          const storedMessages = await conversationSyncService.handleIncomingMessage({
            rawMessage: payload,
            fromPeerPublicKey: from,
            expectedConversationId,
            symmetricKey: securityContext.symmetricKey,
            remoteSignaturePublicKey: securityContext.remoteSignaturePublicKey,
          });

          if (storedMessages.length > 0) {
            await queryClient.invalidateQueries({
              queryKey: ["conversation-messages", storedMessages[0].conversationId],
            });
          }
        } catch (error) {
          console.warn("[PeerChatBootstrap] Ignoring invalid incoming chat message.", {
            from,
            messageId,
            error: error instanceof Error ? error.message : String(error),
          });
        }
      },
    }),
  );

  unsubscribes.push(
    peerMessageService.on<unknown>({
      event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CHAT_MESSAGE_SYNC_REQUEST,
      handler: async ({ from, payload }) => {
        const securityContext = getPeerSecurityContext(from);
        if (securityContext === null) return;

        try {
          await conversationSyncService.handleSyncRequest(from, payload);
        } catch (error) {
          console.warn("[PeerChatBootstrap] Failed to handle message sync request.", {
            from,
            error: error instanceof Error ? error.message : String(error),
          });
        }
      },
    }),
  );

  unsubscribes.push(
    peerMessageService.on<unknown>({
      event: OPEN_ORBIT_CONSTANT.EVENT_NAME.PEER_CHAT_MESSAGE_SYNC_RESPONSE,
      handler: async ({ from, payload }) => {
        const securityContext = getPeerSecurityContext(from);
        if (securityContext === null) return;

        try {
          const expectedConversationId = conversationMessageService.getConversationIdForPeer(from);
          const storedMessages = await conversationSyncService.handleSyncResponse({
            fromPeerPublicKey: from,
            payload,
            expectedConversationId,
            symmetricKey: securityContext.symmetricKey,
            remoteSignaturePublicKey: securityContext.remoteSignaturePublicKey,
          });

          if (storedMessages.length > 0) {
            await queryClient.invalidateQueries({
              queryKey: ["conversation-messages", storedMessages[0].conversationId],
            });
          }
        } catch (error) {
          console.warn("[PeerChatBootstrap] Failed to handle message sync response.", {
            from,
            error: error instanceof Error ? error.message : String(error),
          });
        }
      },
    }),
  );

  return () => {
    unsubscribes.forEach((unsubscribe) => unsubscribe());
  };
}
