import { usePeerPairKeyContext } from "@/features/auth/contexts/peerPairKey.context.js";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { ReplayManagerContext } from "../contexts/replayManager.context.js";
import { replayStorageService } from "../services/replayStorage.service.js";
import { ReplayManager } from "@/shared/lib/openorbit-client/replay.manager.js";
import { toHex } from "@/shared/utils/bytes.util.js";

interface InterfaceReplayManagerProviderProps {
  children: React.ReactNode;
}

let instance: ReplayManager | null = null;

//Evita problema com reload do vite, sem isso os sockets ficariam aberto mesmo depois de um reload.
if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    instance?.destroy();
    instance = null;
  });
}

export function ReplayManagerProvider({ children }: InterfaceReplayManagerProviderProps) {
  const { peerPairKey } = usePeerPairKeyContext();

  const publicKey = peerPairKey === null ? undefined : toHex(peerPairKey.publicKey);
  const privateKey = peerPairKey === null ? undefined : toHex(peerPairKey.privateKey);

  const [replayManager] = useState<ReplayManager>(() => {
    instance ??= new ReplayManager(
      privateKey === undefined || publicKey === undefined ? null : { privateKey, publicKey },
    );
    return instance;
  });

  const add = useCallback(
    async (props: { id: string; url: string }) => {
      const replay = await replayManager.create(props);
      replayStorageService.add(props.id, props.url);

      return replay;
    },
    [replayManager],
  );

  const remove = useCallback(
    (id: string) => {
      const result = replayManager.delete(id);
      if (result) replayStorageService.remove(id);

      return result;
    },
    [replayManager],
  );

  const get = useCallback((id: string) => replayManager.get(id), [replayManager]);

  const has = useCallback((id: string) => replayManager.has(id), [replayManager]);

  useSyncExternalStore(replayManager.subscribe, replayManager.getSnapshot, replayManager.getServerSnapshot);

  useEffect(() => {
    if (privateKey === undefined || publicKey === undefined) {
      replayManager.clearKeyPair();
      return;
    }

    void replayManager.updateKeyPair({ privateKey, publicKey });
  }, [replayManager, publicKey, privateKey]);

  useEffect(() => {
    if (publicKey !== undefined && privateKey !== undefined) {
      replayStorageService.getAll().forEach(({ id, url }) => {
        if (replayManager.has(id)) return;
        void replayManager.create({ id, url }).catch(console.error);
      });
    }
  }, [replayManager, publicKey, privateKey]);

  return (
    <ReplayManagerContext.Provider value={{ delete: remove, add, get, has, replays: replayManager.list() }}>
      {children}
    </ReplayManagerContext.Provider>
  );
}
