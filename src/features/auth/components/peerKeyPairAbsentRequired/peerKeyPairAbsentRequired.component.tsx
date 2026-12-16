import { usePeerPairKeyContext } from "../../contexts/peerPairKey.context";
import type { PropsWithChildren } from "react";
import { Navigate } from "react-router";

export function PeerKeyPairAbsentRequired({ children }: PropsWithChildren) {
  const { peerPairKey } = usePeerPairKeyContext();
  if (peerPairKey !== null) return <Navigate to="/conversations" replace />;

  return children;
}
