import { useEffect, useMemo, useRef, type PropsWithChildren } from "react";
import { usePeerPairKeyContext } from "@/features/auth/contexts/peerPairKey.context.js";
import { replayManager } from "@/shared/lib/openorbit-client/replay/replay.manager.js";
import { replayStorageService } from "../services/replayStorage.service.js";
import { LoggerService } from "@/shared/services/logger.service";
import { toHex } from "@/shared/utils/bytes.util.js";

const logger = new LoggerService("ReplayManagerProvider");

// Evita vazamento de sockets no HMR do Vite; o dispose destrói a instância ativa.
if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    logger.debug("Descartando ReplayManager no HMR.");
    replayManager.destroy();
  });
}

export function ReplayManagerProvider({ children }: PropsWithChildren) {
  const { peerPairKey } = usePeerPairKeyContext();

  const keyPair = useMemo(() => {
    if (peerPairKey === null) return null;

    return {
      publicKey: toHex(peerPairKey.publicKey),
      privateKey: toHex(peerPairKey.privateKey),
    };
  }, [peerPairKey]);

  const previousKeyPairRef = useRef<typeof keyPair>(null);

  useEffect(() => {
    const previousKeyPair = previousKeyPairRef.current;
    previousKeyPairRef.current = keyPair;

    if (keyPair === null) return replayManager.clearKeyPair();

    const hasSameKey =
      previousKeyPair?.publicKey === keyPair.publicKey && previousKeyPair?.privateKey === keyPair.privateKey;

    if (hasSameKey) return;

    void replayManager.updateKeyPair(keyPair).catch((error) => {
      logger.error("Falha ao atualizar key pair nos replays.", error);
    });
  }, [keyPair]);

  useEffect(() => {
    if (keyPair === null) return;

    const storedReplays = replayStorageService.getAll();
    storedReplays.forEach(({ id, name, url }) => {
      if (replayManager.has(id)) return;

      try {
        replayManager.create({ id, name, url });
      } catch (error) {
        logger.error("Falha ao criar replay carregado do storage.", { id, name, url, error });
      }
    });
  }, [keyPair]);

  return children;
}
