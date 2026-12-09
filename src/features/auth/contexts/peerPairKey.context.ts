import { createContext, useContext } from "react";

export type PeerPairKeyStatusType = "loading" | "loaded";

export interface InterfacePeerPairKey {
  privateKey: Uint8Array<ArrayBuffer>;
  publicKey: Uint8Array<ArrayBuffer>;
}

interface InterfacePeerPairKeyContext {
  importPairKey: (pairKey: string) => void;
  peerPairKey: InterfacePeerPairKey | null;
  exportPairKey: () => string | null;
  generateRandomPairKey: () => void;
  deletePairKey: () => void;
}

export const PeerPairKeyContext = createContext<InterfacePeerPairKeyContext | null>(null);

export function usePeerPairKeyContext() {
  const context = useContext(PeerPairKeyContext);
  if (context === null) throw new Error("usePeerPairKeyManager must be used within PeerPairKeyProvider");

  return context;
}
