import type { InterfaceSavedPeer } from "@/shared/lib/openorbit-client/peer/peer.type";

export interface InterfaceStoredPeer extends InterfaceSavedPeer {
  contact: boolean;
  createdAt: string;
  updatedAt: string;
}

export type AddStoredPeerType = Omit<InterfaceStoredPeer, "createdAt" | "updatedAt">;
