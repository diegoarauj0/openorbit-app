export type InterfaceFindPeerByPublicKeyResponse = {
  exist: boolean;
};

export interface InterfaceSavedPeer {
  id: string;
  publicKey: string;
  name?: string;
}
