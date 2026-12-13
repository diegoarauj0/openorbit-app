import { notificationService } from "@/shared/services/notification.service";
import { peerHandshakeService } from "../services/peerHandshake.service";
import { peerStorageService } from "../services/peerStorage.service";

// Keeps the same notification alive while the handshake of a peer progresses.
const peerNotificationIds = new Map<string, string>();

function takePeerNotificationId(peerId: string): string | undefined {
  const notificationId = peerNotificationIds.get(peerId);

  peerNotificationIds.delete(peerId);

  return notificationId;
}

export function peerHandshakeBootstrap() {
  peerHandshakeService.initialize();

  peerHandshakeService.on("peer.request.received", ({ publicKey }) => {
    const previousNotificationId = takePeerNotificationId(publicKey);

    if (previousNotificationId !== undefined) {
      notificationService.close(previousNotificationId);
    }

    const notificationId = notificationService.confirmation(`O peer ${publicKey} deseja adicionar você como contato.`, {
      closeOnAccept: false,
      onAccept: () => {
        notificationService.loading(`Estabelecendo conexão com o peer ${publicKey}...`, notificationId);

        void peerHandshakeService.accept(publicKey).catch((error: unknown) => {
          console.error("[PeerHandshakeBootstrap] Failed to accept peer request", error);
        });
      },
      onReject: () => {
        peerNotificationIds.delete(publicKey);

        void peerHandshakeService.reject(publicKey).catch((error: unknown) => {
          console.error("[PeerHandshakeBootstrap] Failed to reject peer request", error);

          notificationService.error(`Não foi possível recusar o convite do peer ${publicKey}.`);
        });
      },
    });

    peerNotificationIds.set(publicKey, notificationId);
  });

  peerHandshakeService.on("peer.request.rejected", ({ peerId }) => {
    notificationService.error(`O peer ${peerId} recusou o convite.`, takePeerNotificationId(peerId));
  });

  peerHandshakeService.on("peer.added", ({ peerId }) => {
    notificationService.success(`Peer ${peerId} foi adicionado com sucesso.`, takePeerNotificationId(peerId));
    peerStorageService.add({ publicKey: peerId, contact: true, id: crypto.randomUUID(), name: peerId });
  });

  peerHandshakeService.on("peer.error", ({ peerId, error }) => {
    console.error(`[PeerHandshakeBootstrap] Peer ${peerId} handshake failed`, error);

    notificationService.error(`Não foi possível adicionar o peer ${peerId}.`, takePeerNotificationId(peerId));
  });
}
