import { notificationService } from "@/shared/services/notification.service";
import { peerHandshakeService } from "../services/peerHandshake.service";
import { peerStorageService } from "../services/peerStorage.service";
import { AlreadyExistsError, OpenOrbitError } from "@/shared/errors";
import { LoggerService } from "@/shared/services/logger.service";
import type { TFunction } from "i18next";
import { STORAGE_KEY_CONSTANT } from "@/shared/constants/storageKey.constant";
import { pairKeyStorageService } from "@/shared/services/pairKeyStorage.service";
import { toHex } from "@/shared/utils/bytes.util";
import { buildConversationId } from "@/features/conversations/utils/conversation.util";
import { messageStorageService } from "@/features/conversations/services/messageStorage.service";
import { queryClient } from "@/app/queryClient";
import { conversationMessagesQueryKey } from "@/features/conversations/queries/useConversationMessagesInfinite.query";

const logger = new LoggerService("PeerHandshakeBootstrap");

// Keeps the same notification alive while the handshake of a peer progresses.
const peerNotificationIds = new Map<string, string>();

function takePeerNotificationId(peerId: string): string | undefined {
  const notificationId = peerNotificationIds.get(peerId);

  peerNotificationIds.delete(peerId);

  return notificationId;
}

function getLocalPublicKeyHex(): string | null {
  const pairKey = pairKeyStorageService.get(STORAGE_KEY_CONSTANT.PEER_PAIR_KEY);

  if (pairKey === null) {
    return null;
  }

  return toHex(pairKey.publicKey);
}

async function resetExistingConversation(peerPublicKey: string): Promise<void> {
  const localPublicKeyHex = getLocalPublicKeyHex();

  if (localPublicKeyHex !== null) {
    const conversationId = buildConversationId(localPublicKeyHex, peerPublicKey);
    await messageStorageService.removeByConversationId(conversationId);
    await queryClient.invalidateQueries({ queryKey: conversationMessagesQueryKey(conversationId) });
  }

  const existingPeer = peerStorageService.getByPublicKey(peerPublicKey);

  if (existingPeer !== undefined) {
    await peerStorageService.remove(existingPeer.id);
  }
}

export function peerHandshakeBootstrap(t: TFunction<"peers">): () => void {
  logger.debug("Inicializando bootstrap de handshake de peers.");

  const disposeMessages = peerHandshakeService.initialize();
  const unsubscribes: Array<() => void> = [disposeMessages];

  unsubscribes.push(
    peerHandshakeService.on("peer.request.received", ({ publicKey, existingPeer }) => {
      const previousNotificationId = takePeerNotificationId(publicKey);

      if (previousNotificationId !== undefined) {
        notificationService.close(previousNotificationId);
      }

      const onReject = () => {
        peerNotificationIds.delete(publicKey);

        void peerHandshakeService.reject(publicKey).catch((error: unknown) => {
          logger.error("Falha ao recusar convite de contato.", { peerId: publicKey, error });

          notificationService.error(t("HANDSHAKE.REJECT_ERROR", { peerId: publicKey }));
        });
      };

      const onAccept = () => {
        notificationService.loading(t("HANDSHAKE.CONNECTING", { peerId: publicKey }), notificationId);

        void (async () => {
          if (existingPeer !== undefined) {
            await resetExistingConversation(publicKey);
          }

          await peerHandshakeService.accept(publicKey);
        })().catch((error: unknown) => {
          logger.error("Falha ao aceitar convite de contato.", { peerId: publicKey, error });

          const message = error instanceof OpenOrbitError ? error.message : t("HANDSHAKE.ERROR_DEFAULT", { peerId: publicKey });
          notificationService.error(message, takePeerNotificationId(publicKey));
        });
      };

      const options = {
        closeOnAccept: false,
        acceptLabel: existingPeer !== undefined ? t("HANDSHAKE.RESET_ACCEPT") : t("HANDSHAKE.ACCEPT"),
        rejectLabel: existingPeer !== undefined ? t("HANDSHAKE.RESET_REJECT") : t("HANDSHAKE.REJECT"),
        onAccept,
        onReject,
      };

      const notificationId = notificationService.confirmation(
        existingPeer !== undefined
          ? t("HANDSHAKE.RESET_REQUEST_MESSAGE", { peerId: publicKey })
          : t("HANDSHAKE.REQUEST_MESSAGE", { peerId: publicKey }),
        options,
      );

      peerNotificationIds.set(publicKey, notificationId);
    }),
  );

  unsubscribes.push(
    peerHandshakeService.on("peer.request.rejected", ({ peerId }) => {
      notificationService.error(t("HANDSHAKE.REQUEST_REJECTED", { peerId }), takePeerNotificationId(peerId));
    }),
  );

  unsubscribes.push(
    peerHandshakeService.on("peer.added", (peer) => {
      const existingPeer = peerStorageService.getByPublicKey(peer.peerId);

      if (existingPeer !== undefined) {
        return notificationService.success(
          t("HANDSHAKE.ALREADY_IN_CONTACTS", { peerId: peer.peerId }),
          takePeerNotificationId(peer.peerId),
        );
      }

      notificationService.success(
        t("HANDSHAKE.ADDED_SUCCESS", { peerId: peer.peerId }),
        takePeerNotificationId(peer.peerId),
      );

      void peerStorageService
        .add({
          publicKey: peer.peerId,
          contact: true,
          id: crypto.randomUUID(),
          name: peer.peerId,
          symmetricKey: peer.symmetricKey,
          localSignaturePrivateKey: peer.localSignaturePrivateKey,
          localSignaturePublicKey: peer.localSignaturePublicKey,
          remoteSignaturePublicKey: peer.remoteSignaturePublicKey,
        })
        .catch((error: unknown) => {
          logger.error("Falha ao persistir peer após handshake.", { peerId: peer.peerId, error });
          const message =
            error instanceof AlreadyExistsError
              ? t("HANDSHAKE.SAVE_ALREADY_EXISTS", { peerId: peer.peerId })
              : t("HANDSHAKE.SAVE_ERROR", { peerId: peer.peerId });
          notificationService.error(message);
        });
    }),
  );

  unsubscribes.push(
    peerHandshakeService.on("peer.error", ({ peerId, error }) => {
      logger.error("Handshake com peer falhou.", { peerId, error });

      const message = error instanceof OpenOrbitError ? error.message : t("HANDSHAKE.ERROR_DEFAULT", { peerId });

      notificationService.error(message, takePeerNotificationId(peerId));
    }),
  );

  return () => {
    unsubscribes.forEach((unsubscribe) => unsubscribe());
    logger.debug("Bootstrap de handshake de peers finalizado.");
  };
}
