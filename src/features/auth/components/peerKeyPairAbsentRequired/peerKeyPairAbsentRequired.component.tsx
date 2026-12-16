import { usePeerPairKeyContext } from "../../contexts/peerPairKey.context";
import type { PropsWithChildren } from "react";
import { Navigate } from "react-router";
import { ROUTE_CONSTANT } from "@/app/constants/route.constant";

export function PeerKeyPairAbsentRequired({ children }: PropsWithChildren) {
  const { peerPairKey } = usePeerPairKeyContext();
  if (peerPairKey !== null) return <Navigate to={ROUTE_CONSTANT.CONVERSATIONS} replace />;

  return children;
}
