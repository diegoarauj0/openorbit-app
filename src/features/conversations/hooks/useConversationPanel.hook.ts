import { usePeerPairKeyContext } from "@/features/auth/contexts/peerPairKey.context";
import type { InterfaceStoredPeer } from "@/features/peers/types/storedPeer.type";
import { useReplays } from "@/features/replays/hooks/useReplays.hook";
import { buildConversationId } from "../utils/conversation.util";
import { toHex } from "@/shared/utils/bytes.util";
import { useMemo } from "react";

interface UseConversationPanelOptions {
  peer: InterfaceStoredPeer | null;
}

export function useConversationPanel({ peer }: UseConversationPanelOptions) {
  const { peerPairKey } = usePeerPairKeyContext();
  const replays = useReplays();

  const localPublicKey = useMemo(() => {
    if (peerPairKey === null) return null;
    return toHex(peerPairKey.publicKey);
  }, [peerPairKey]);

  const conversationId = useMemo(() => {
    if (peer === null || localPublicKey === null) return null;
    return buildConversationId(localPublicKey, peer.publicKey);
  }, [peer, localPublicKey]);

  const hasHandshake = (peer?.symmetricKey?.trim().length ?? 0) > 0;
  const canSendMessage = hasHandshake && localPublicKey !== null;
  const hasAuthenticatedReplay = replays.some(
    (replay) => replay.connection.connectionStatus === "connected" && replay.auth.authenticateStatus === "authenticated",
  );

  const connectionLabel = !hasHandshake
    ? "Sem handshake"
    : !hasAuthenticatedReplay
      ? "Sem replay autenticado"
      : "Conectado para entrega";

  return {
    canSendMessage,
    connectionLabel,
    conversationId,
    localPublicKey,
  };
}
