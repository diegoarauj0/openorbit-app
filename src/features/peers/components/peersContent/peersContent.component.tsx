import { PeerListComponent } from "../peerList/peerList.component";
import type { PeerType } from "../../types/peer.type";
import * as S from "./peersContent.component.styled";

interface InterfacePeersContentProps {
  storedPeerPublicKeys: ReadonlySet<string>;
  onSelectPeer: (peer: PeerType) => void;
  isFetchingNextPage: boolean;
  selectedPeerId: string | null;
  onLoadMore: () => void;
  hasNextPage: boolean;
  hasReplays: boolean;
  onRetry: () => void;
  isPending: boolean;
  isError: boolean;
  peers: PeerType[];
}

export function PeersContentComponent({
  hasReplays,
  isPending,
  isError,
  peers,
  selectedPeerId,
  storedPeerPublicKeys,
  hasNextPage,
  isFetchingNextPage,
  onSelectPeer,
  onRetry,
  onLoadMore,
}: InterfacePeersContentProps) {
  if (!hasReplays) {
    return <S.StatePanel>Nenhum replay adicionado. Adicione um replay para consultar os peers.</S.StatePanel>;
  }

  if (isPending) {
    return <S.StatePanel>Buscando peers do replay...</S.StatePanel>;
  }

  if (isError) {
    return (
      <S.StatePanel>
        Não foi possível buscar os peers deste replay.
        <S.RetryButton type="button" onClick={onRetry}>
          Tentar novamente
        </S.RetryButton>
      </S.StatePanel>
    );
  }

  const loadMoreFooter = hasNextPage ? (
    <S.LoadMoreButton type="button" onClick={onLoadMore} disabled={isFetchingNextPage}>
      {isFetchingNextPage ? "Carregando..." : "Carregar mais"}
    </S.LoadMoreButton>
  ) : undefined;

  return (
    <PeerListComponent
      selectedPeerId={selectedPeerId}
      peers={peers}
      storedPeerPublicKeys={storedPeerPublicKeys}
      footer={loadMoreFooter}
      onSelect={onSelectPeer}
    />
  );
}
