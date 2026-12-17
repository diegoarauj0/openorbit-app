import { PeerPairKeyContext, type InterfacePeerPairKey } from "../contexts/peerPairKey.context";
import { pairKeyStorageService } from "@/shared/services/pairKeyStorage.service";
import { STORAGE_KEY_CONSTANT } from "@/shared/constants/storageKey.constant";
import { useCallback, useState, type PropsWithChildren } from "react";
import { pairKeyService } from "@/shared/services/pairKey.service";
import { usePairKeyValidator } from "../validators/usePairKeyValidator.hook";
import { fromHex, toHex } from "@/shared/utils/bytes.util";

export function PeerPairKeyProvider({ children }: PropsWithChildren) {
  const [peerPairKey, setPeerPairKey] = useState<InterfacePeerPairKey | null>(() =>
    pairKeyStorageService.get(STORAGE_KEY_CONSTANT.PEER_PAIR_KEY),
  );
  const pairKeyValidator = usePairKeyValidator();

  const pairKeyStringToBytes = useCallback((pairKey: { privateKey: string; publicKey: string }) => {
    return {
      privateKey: fromHex(pairKey.privateKey),
      publicKey: fromHex(pairKey.publicKey),
    };
  }, []);

  function exportPairKey() {
    if (peerPairKey === null) return null;
    return `${toHex(peerPairKey.publicKey)}:${toHex(peerPairKey.privateKey)}`;
  }

  function importPairKey(pairKeyInString: string) {
    const result = pairKeyValidator.parse(pairKeyInString);
    const pairKey = pairKeyStringToBytes({ privateKey: result.privateKeyHex, publicKey: result.publicKeyHex });

    pairKeyStorageService.save(STORAGE_KEY_CONSTANT.PEER_PAIR_KEY, pairKey);
    setPeerPairKey(pairKey);
  }

  async function generateRandomPairKey() {
    const pairKey = await pairKeyService.generateRandomPairKey();

    pairKeyStorageService.save(STORAGE_KEY_CONSTANT.PEER_PAIR_KEY, pairKey);
    setPeerPairKey(pairKey);
  }

  async function deletePairKey() {
    pairKeyStorageService.delete(STORAGE_KEY_CONSTANT.PEER_PAIR_KEY);
    setPeerPairKey(null);
  }

  return (
    <PeerPairKeyContext.Provider
      value={{ peerPairKey, exportPairKey, generateRandomPairKey, importPairKey, deletePairKey }}
    >
      {children}
    </PeerPairKeyContext.Provider>
  );
}
