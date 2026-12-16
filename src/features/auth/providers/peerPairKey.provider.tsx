import { PeerPairKeyContext, type InterfacePeerPairKey } from "../contexts/peerPairKey.context";
import { pairKeyStorageService } from "@/shared/services/pairKeyStorage.service";
import { STORAGE_KEY_CONSTANT } from "@/shared/constants/storageKey.constant";
import { useCallback, useState, type PropsWithChildren } from "react";
import { pairKeyService } from "@/shared/services/pairKey.service";
import { pairKeyValidator } from "../validators/keyPair.validator";
import { fromHex, toHex } from "@/shared/utils/bytes.util";

export function PeerPairKeyProvider({ children }: PropsWithChildren) {
  const [peerPairKey, setPeerPairKey] = useState<InterfacePeerPairKey | null>(() =>
    pairKeyStorageService.get(STORAGE_KEY_CONSTANT.PEER_PAIR_KEY),
  );

  const pairKeyStringToBytes = useCallback((pairKey: { privateKey: string; publicKey: string }) => {
    return {
      privateKey: fromHex(pairKey.privateKey),
      publicKey: fromHex(pairKey.publicKey),
    };
  }, []);

  const exportPairKey = useCallback(() => {
    if (peerPairKey === null) return null;
    return `${toHex(peerPairKey.publicKey)}:${toHex(peerPairKey.privateKey)}`;
  }, [peerPairKey]);

  const importPairKey = useCallback(
    (pairKeyInString: string) => {
      const result = pairKeyValidator.parse(pairKeyInString);
      const pairKey = pairKeyStringToBytes({ privateKey: result.privateKeyHex, publicKey: result.publicKeyHex });

      pairKeyStorageService.save(STORAGE_KEY_CONSTANT.PEER_PAIR_KEY, pairKey);
      setPeerPairKey(pairKey);
    },
    [pairKeyStringToBytes],
  );

  const generateRandomPairKey = useCallback(async () => {
    const pairKey = await pairKeyService.generateRandomPairKey();

    pairKeyStorageService.save(STORAGE_KEY_CONSTANT.PEER_PAIR_KEY, pairKey);
    setPeerPairKey(pairKey);
  }, []);

  const deletePairKey = useCallback(async () => {
    pairKeyStorageService.delete(STORAGE_KEY_CONSTANT.PEER_PAIR_KEY);
    setPeerPairKey(null);
  }, []);

  return (
    <PeerPairKeyContext.Provider
      value={{ peerPairKey, exportPairKey, generateRandomPairKey, importPairKey, deletePairKey }}
    >
      {children}
    </PeerPairKeyContext.Provider>
  );
}
