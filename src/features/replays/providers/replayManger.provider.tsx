import { usePeerPairKeyContext } from "@/features/auth/contexts/peerPairKey.context.js";
import { ReplayManagerService } from "../services/replayManager.service.js";
import { ReplayManagerContext } from "../contexts/replayManager.context.js";
import { toHex } from "@/shared/utils/bytes.util.js";
import { useEffect, useState } from "react";

interface InterfaceReplayManagerProviderProps {
  children: React.ReactNode;
}

export function ReplayManagerProvider({ children }: InterfaceReplayManagerProviderProps) {
  const { peerPairKey } = usePeerPairKeyContext();

  const publicKey = peerPairKey === null ? null : toHex(peerPairKey.publicKey);
  const privateKey = peerPairKey === null ? null : toHex(peerPairKey.privateKey);

  const [replayManager, setReplayManager] = useState<ReplayManagerService | null>(() => {
    if (publicKey === null || privateKey === null) return null;

    return new ReplayManagerService({ publicKey, privateKey });
  });

  useEffect(() => {
    if (publicKey === null || privateKey === null) {
      if (replayManager !== null) {
        replayManager.closeAll();
        setReplayManager(null);
      }

      return;
    }

    if (replayManager === null) {
      setReplayManager(new ReplayManagerService({ publicKey, privateKey }));
    }
  }, [publicKey, privateKey, replayManager]);

  useEffect(() => {
    if (replayManager === null || publicKey === null || privateKey === null) return;

    void replayManager.updateKeys({ publicKey, privateKey });
  }, [publicKey, privateKey, replayManager]);

  return <ReplayManagerContext.Provider value={replayManager}>{children}</ReplayManagerContext.Provider>;
}
