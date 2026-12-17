import { useCallback, useEffect, useMemo, useRef, useSyncExternalStore, type PropsWithChildren } from "react";
import { usePeerPairKeyContext } from "@/features/auth/contexts/peerPairKey.context.js";
import { replayManager } from "@/shared/lib/openorbit-client/replay/replay.manager.js";
import { ReplayManagerContext } from "../contexts/replayManager.context.js";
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

  const replaySnapshot = useSyncExternalStore(
    replayManager.subscribe,
    replayManager.getSnapshot,
    replayManager.getServerSnapshot,
  );

  const previousKeyPairRef = useRef<typeof keyPair>(null);

  useEffect(() => {
    const previousKeyPair = previousKeyPairRef.current;
    previousKeyPairRef.current = keyPair;

    if (keyPair === null) {
      replayManager.clearKeyPair();
      return;
    }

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

  const addReplay = useCallback((props: { name: string; url: string }) => {
    const id = crypto.randomUUID();
    const replay = replayManager.create({ id, name: props.name, url: props.url });

    try {
      replayStorageService.add(id, props.name, props.url);
    } catch (error) {
      try {
        replayManager.delete(id);
      } catch (rollbackError) {
        logger.error("Falha ao fazer rollback do replay após erro de storage.", { id, error: rollbackError });
      }

      throw error;
    }

    return replay;
  }, []);

  const removeReplay = useCallback((id: string) => {
    replayStorageService.remove(id);
    return replayManager.delete(id);
  }, []);

  const clearReplays = useCallback(() => {
    replayManager.destroy();
    replayStorageService.clear();
  }, []);

  const getReplay = useCallback((id: string) => replayManager.get(id), []);
  const hasReplay = useCallback((id: string) => replayManager.has(id), []);
  const retryReplay = useCallback((id: string) => replayManager.retry(id), []);

  const contextValue = useMemo(() => {
    const replays = replaySnapshot.length >= 0 ? replayManager.list() : replayManager.list();

    return {
      addReplay,
      removeReplay,
      clearReplays,
      getReplay,
      hasReplay,
      retryReplay,
      replays,
    };
  }, [addReplay, clearReplays, getReplay, hasReplay, removeReplay, retryReplay, replaySnapshot]);

  return <ReplayManagerContext.Provider value={contextValue}>{children}</ReplayManagerContext.Provider>;
}
