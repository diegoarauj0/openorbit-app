import { notificationService } from "@/shared/services/notification.service";
import { peerHandshakeService } from "../services/peerHandshake.service";
import { peerStorageService } from "../services/peerStorage.service";
import { AlreadyExistsError, OpenOrbitError } from "@/shared/errors";
import { LoggerService } from "@/shared/services/logger.service";

const logger = new LoggerService("PeerHandshakeBootstrap");

// Keeps the same notification alive while the handshake of a peer progresses.
const peerNotificationIds = new Map<string, string>();

function takePeerNotificationId(peerId: string): string | undefined {
  const notificationId = peerNotificationIds.get(peerId);

  peerNotificationIds.delete(peerId);

  return notificationId;
}

export function peerHandshakeBootstrap(): () => void {
  logger.debug("Inicializando bootstrap de handshake de peers.");

  const disposeMessages = peerHandshakeService.initialize();
  const unsubscribes: Array<() => void> = [disposeMessages];

  unsubscribes.push(
    peerHandshakeService.on("peer.request.received", ({ publicKey }) => {
      const previousNotificationId = takePeerNotificationId(publicKey);

      if (previousNotificationId !== undefined) {
        notificationService.close(previousNotificationId);
      }

      const onAccept = () => {
        notificationService.loading(`Estabelecendo conexão com o peer ${publicKey}...`, notificationId);

        void peerHandshakeService.accept(publicKey).catch((error: unknown) => {
          logger.error("Falha ao aceitar convite de contato.", { peerId: publicKey, error });
        });
      };

      const onReject = () => {
        peerNotificationIds.delete(publicKey);

        void peerHandshakeService.reject(publicKey).catch((error: unknown) => {
          logger.error("Falha ao recusar convite de contato.", { peerId: publicKey, error });

          notificationService.error(`Não foi possível recusar o convite do peer ${publicKey}.`);
        });
      };

      const options = { closeOnAccept: false, onAccept, onReject };

      const notificationId = notificationService.confirmation(
        `O peer ${publicKey} deseja adicionar você como contato.`,
        options,
      );

      peerNotificationIds.set(publicKey, notificationId);
    }),
  );

  unsubscribes.push(
    peerHandshakeService.on("peer.request.rejected", ({ peerId }) => {
      notificationService.error(`O peer ${peerId} recusou o convite.`, takePeerNotificationId(peerId));
    }),
  );

  unsubscribes.push(
    peerHandshakeService.on("peer.added", (peer) => {
      const existingPeer = peerStorageService.getByPublicKey(peer.peerId);

      if (existingPeer !== undefined) {
        return notificationService.success(
          `O peer ${peer.peerId} já está na sua lista de contatos.`,
          takePeerNotificationId(peer.peerId),
        );
      }

      notificationService.success(
        `Peer ${peer.peerId} foi adicionado com sucesso.`,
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
              ? `O peer ${peer.peerId} já está na sua lista de contatos.`
              : `Peer ${peer.peerId} foi autenticado, mas não foi possível salvá-lo localmente.`;
          notificationService.error(message);
        });
    }),
  );

  unsubscribes.push(
    peerHandshakeService.on("peer.error", ({ peerId, error }) => {
      logger.error("Handshake com peer falhou.", { peerId, error });

      const message =
        error instanceof OpenOrbitError ? error.message : `Não foi possível concluir o handshake com o peer ${peerId}.`;
      
        notificationService.error(message, takePeerNotificationId(peerId));
    }),
  );

  return () => {
    unsubscribes.forEach((unsubscribe) => unsubscribe());
    logger.debug("Bootstrap de handshake de peers finalizado.");
  };
}
