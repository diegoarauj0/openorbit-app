import type { ReplayEntry } from "@/shared/lib/openorbit-client/replay/replay.manager";
import { PeerItemComponent } from "../peerItem/peerItem.component";
import type { PeerType } from "../../types/peer.type";
import * as S from "./peerList.component.styled";

interface InterfacePeerListProps {
  onSelect: (peer: PeerType) => void;
  selectedPeerId: string | null;
  replays: ReplayEntry[];
  isPending: boolean;
  refetch: () => void;
  peers: PeerType[];
  isError: boolean;
}

export function PeerListComponent(props: InterfacePeerListProps) {
  const { peers, selectedPeerId, onSelect, replays, isError, isPending, refetch } = props;

  if (replays.length === 0) {
    return <S.EmptyState>Nenhum replay adicionado. Adicione um replay para consultar os peers.</S.EmptyState>;
  }

  if (isPending) {
    return <S.EmptyState>Buscando peers do replay...</S.EmptyState>;
  }

  if (isError) {
    return (
      <S.EmptyState>
        Não foi possível buscar os peers deste replay.
        <S.RetryButton type="button" onClick={() => void refetch()}>
          Tentar novamente
        </S.RetryButton>
      </S.EmptyState>
    );
  }

  if (peers.length === 0) {
    return <S.EmptyState>Nenhum peer encontrado neste replay.</S.EmptyState>;
  }

  return (
    <S.PeerList>
      <S.PeerListHeader>
        <S.Title>Peers</S.Title>
        <S.Badge>
          {peers.length} {peers.length === 1 ? "item" : "itens"}
        </S.Badge>
      </S.PeerListHeader>

      <S.List>
        {peers.map((peer) => (
          <PeerItemComponent key={peer.id} peer={peer} isSelected={peer.id === selectedPeerId} onSelect={onSelect} />
        ))}
      </S.List>
    </S.PeerList>
  );
}
