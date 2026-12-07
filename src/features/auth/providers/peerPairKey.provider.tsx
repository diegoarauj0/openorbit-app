import { PeerPairKeyContext, type InterfacePeerPairKey } from "../contexts/peerPairKey.context";
import { pairKeyStorageService } from "@/shared/services/pairKeyStorage.service";
import { useCallback, useState, type PropsWithChildren } from "react";
import { pairKeyService } from "@/shared/services/pairKey.service";
import { fromHex, toHex } from "@/shared/utils/bytes.util";

const PEER_PAIR_KEY_STORAGE_NAME = "peerPairKey";

export function PeerPairKeyProvider({ children }: PropsWithChildren) {
  const [peerPairKey, setPeerPairKey] = useState<InterfacePeerPairKey | null>(() =>
    pairKeyStorageService.get(PEER_PAIR_KEY_STORAGE_NAME),
  );

  const exportPairKey = useCallback(() => {
    if (peerPairKey === null) return null;
    return `${toHex(peerPairKey.publicKey)}:${toHex(peerPairKey.privateKey)}`;
  }, [peerPairKey]);

  const importPairKey = useCallback((pairKeyInString: string) => {
    const [publicKey, privateKey] = pairKeyInString.split(":");
    const pairKey = { privateKey: fromHex(privateKey), publicKey: fromHex(publicKey) };

    pairKeyStorageService.save(PEER_PAIR_KEY_STORAGE_NAME, pairKey);
    setPeerPairKey(pairKey);
  }, []);

  const generateRandomPairKey = useCallback(async () => {
    const pairKey = await pairKeyService.generateRandomPairKey();

    pairKeyStorageService.save(PEER_PAIR_KEY_STORAGE_NAME, pairKey);
    setPeerPairKey(pairKey);
  }, []);

  const deletePairKey = useCallback(async () => {
    pairKeyStorageService.delete(PEER_PAIR_KEY_STORAGE_NAME);
    setPeerPairKey(null);
  }, []);

  return (
    <PeerPairKeyContext.Provider
      value={{ peerPairKey: peerPairKey, exportPairKey, generateRandomPairKey, importPairKey, deletePairKey }}
    >
      {children}
    </PeerPairKeyContext.Provider>
  );
}
