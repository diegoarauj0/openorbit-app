import { peerMessageService } from "@/shared/lib/openorbit-client/peer/peer.message";
import { OPEN_ORBIT_CONSTANT } from "@/shared/lib/openorbit-client/openorbit.constant";
import { peerStorageService } from "@/features/peers/services/peerStorage.service";
import { queryClient } from "@/app/queryClient";
import { conversationMessageService } from "../services/conversationMessage.service";
import { conversationSyncService } from "../services/conversationSync.service";
import { LoggerService } from "@/shared/services/logger.service";

const logger = new LoggerService("PeerChatBootstrap");

function getPeerSecurityContext(from: string): { symmetricKey: string; remoteSignaturePublicKey: string } | null {
  const peer = peerStorageService.getByPublicKey(from);

  if (peer === undefined) {
    logger.warn("Mensagem de chat ignorada: peer desconhecido.", { from });
    return null;
  }

  const symmetricKey = peer.symmetricKey?.trim();
  const remoteSignaturePublicKey = peer.remoteSignaturePublicKey?.trim();

  if (symmetricKey === undefined || symmetricKey.length === 0) {
    logger.warn("Mensagem de chat ignorada: peer sem chave simétrica.", { from, peerId: peer.id });
    return null;
  }

  if (remoteSignaturePublicKey === undefined || remoteSignaturePublicKey.length === 0) {
    logger.warn("Mensagem de chat ignorada: peer sem chave pública de assinatura remota.", { from, peerId: peer.id });
    return null;
  }

  return { symmetricKey, remoteSignaturePublicKey };
}

export function peerChatBootstrap(): () => void {
  logger.debug("Inicializando bootstrap de chat de peers.");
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
          logger.warn("Mensagem de chat recebida inválida; ignorando.", { from, messageId, error });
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
          logger.warn("Falha ao tratar pedido de sincronização de mensagens.", { from, error });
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
          logger.warn("Falha ao tratar resposta de sincronização de mensagens.", { from, error });
        }
      },
    }),
  );

  return () => {
    unsubscribes.forEach((unsubscribe) => unsubscribe());
    logger.debug("Bootstrap de chat de peers finalizado.");
  };
}
