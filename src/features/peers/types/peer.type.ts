export type PeerType = {
  connectedAt: string;
  publicKey: string;
  id: string;
};

export type FindAllPeersResponseType = {
  start: number;
  limit: number;
  peers: PeerType[];
};
