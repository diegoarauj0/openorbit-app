import { ContextProviderError } from "@/shared/errors";
import { createContext, useContext } from "react";

export type PeerPairKeyStatusType = "loading" | "loaded";

export interface InterfacePeerPairKey {
  privateKey: Uint8Array<ArrayBuffer>;
  publicKey: Uint8Array<ArrayBuffer>;
}

interface InterfacePeerPairKeyContext {
  generateRandomPairKey: () => Promise<void>;
  importPairKey: (pairKey: string) => void;
  peerPairKey: InterfacePeerPairKey | null;
  exportPairKey: () => string | null;
  deletePairKey: () => Promise<void>;
}

export const PeerPairKeyContext = createContext<InterfacePeerPairKeyContext | null>(null);

export function usePeerPairKeyContext(): InterfacePeerPairKeyContext {
  const context = useContext(PeerPairKeyContext);
  
  if (context === null) {
    throw new ContextProviderError("usePeerPairKeyContext must be used within PeerPairKeyProvider.");
  }

  return context;
}
