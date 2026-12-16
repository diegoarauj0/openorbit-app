import { usePeerPairKeyContext } from "../../contexts/peerPairKey.context";
import { ROUTE_CONSTANT } from "@/app/constants/route.constant";
import type { PropsWithChildren } from "react";
import { Navigate } from "react-router";

export function PeerKeyPairAbsentRequired({ children }: PropsWithChildren) {
  const { peerPairKey } = usePeerPairKeyContext();

  if (peerPairKey !== null) return <Navigate to={ROUTE_CONSTANT.CONVERSATIONS} replace />;

  return children;
}
