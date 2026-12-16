import { PeerPairKeyContext, type InterfacePeerPairKey } from "../contexts/peerPairKey.context";
import { pairKeyStorageService } from "@/shared/services/pairKeyStorage.service";
import { useCallback, useState, type PropsWithChildren } from "react";
import { pairKeyService } from "@/shared/services/pairKey.service";
import { fromHex, toHex } from "@/shared/utils/bytes.util";
import { STORAGE_KEY_CONSTANT } from "@/shared/constants/storageKey.constant";

function parsePairKey(pairKeyInString: string): InterfacePeerPairKey {
  if (typeof pairKeyInString !== "string" || pairKeyInString.trim().length === 0) {
    throw new Error("Pair key must be a non-empty string.");
  }

  const parts = pairKeyInString.split(":");
  
  if (parts.length !== 2) {
    throw new Error("Pair key must be in the format '<publicKeyHex>:<privateKeyHex>'.");
  }

  const [publicKeyHex, privateKeyHex] = parts;
  if (!publicKeyHex || !privateKeyHex) {
    throw new Error("Pair key must contain both public and private key values.");
  }

  return {
    publicKey: fromHex(publicKeyHex),
    privateKey: fromHex(privateKeyHex),
  };
}

export function PeerPairKeyProvider({ children }: PropsWithChildren) {
  const [peerPairKey, setPeerPairKey] = useState<InterfacePeerPairKey | null>(() =>
    pairKeyStorageService.get(STORAGE_KEY_CONSTANT.PEER_PAIR_KEY),
  );

  const exportPairKey = useCallback(() => {
    if (peerPairKey === null) return null;
    return `${toHex(peerPairKey.publicKey)}:${toHex(peerPairKey.privateKey)}`;
  }, [peerPairKey]);

  const importPairKey = useCallback((pairKeyInString: string) => {
    const pairKey = parsePairKey(pairKeyInString);

    pairKeyStorageService.save(STORAGE_KEY_CONSTANT.PEER_PAIR_KEY, pairKey);
    setPeerPairKey(pairKey);
  }, []);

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
