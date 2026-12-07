import { usePeerPairKeyContext } from "../../contexts/peerPairKey.context";
import type { PropsWithChildren } from "react";
import { Navigate } from "react-router";

export function PeerKeyPairRequired({ children }: PropsWithChildren) {
  const { peerPairKey } = usePeerPairKeyContext();
  if (peerPairKey === null) return <Navigate to={"/auth/key-setup"} />;

  return children;
}
