import { usePeerPairKeyContext } from "@/features/auth/contexts/peerPairKey.context";
import { PeerItemComponent } from "../peerItem/peerItem.component";
import type { PeerType } from "../../types/peer.type";
import { toHex } from "@/shared/utils/bytes.util";
import * as S from "./peerList.component.styled";
import { useMemo, type ReactNode } from "react";

interface InterfacePeerListProps {
  onSelect: (peer: PeerType) => void;
  storedPeerPublicKeys: ReadonlySet<string>;
  selectedPeerId: string | null;
  footer?: ReactNode;
  peers: PeerType[];
}

export function PeerListComponent({
  peers,
  selectedPeerId,
  storedPeerPublicKeys,
  footer,
  onSelect,
}: InterfacePeerListProps) {
  const { peerPairKey } = usePeerPairKeyContext();

  const ownPublicKey = useMemo(() => (peerPairKey?.publicKey ? toHex(peerPairKey.publicKey) : null), [peerPairKey]);

  return (
    <S.PeerList>
      <S.PeerListHeader>
        <S.Title>Peers</S.Title>
        <S.Badge>
          {peers.length} {peers.length === 1 ? "item" : "itens"}
        </S.Badge>
      </S.PeerListHeader>

      {peers.length === 0 ? (
        <S.EmptyList>Nenhum peer conectado a este replay no momento.</S.EmptyList>
      ) : (
        <S.List>
          {peers.map((peer) => (
            <PeerItemComponent
              key={peer.id}
              peer={peer}
              isSelected={peer.id === selectedPeerId}
              isOwnPeer={ownPublicKey !== null && peer.publicKey === ownPublicKey}
              isStored={storedPeerPublicKeys.has(peer.publicKey)}
              onSelect={onSelect}
            />
          ))}
        </S.List>
      )}

      {footer}
    </S.PeerList>
  );
}
