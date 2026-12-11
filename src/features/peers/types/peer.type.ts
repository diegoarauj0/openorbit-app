export type PeerType = {
  id: string;
  publicKey?: string;
  connectedAt: string;
};

export type FindAllPeersResponseType = {
  start: number;
  limit: number;
  peers: PeerType[];
};
