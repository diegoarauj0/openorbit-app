import { PeerDetailsComponent } from "../../components/peerDetails/peerDetails.component";
import { useReplayManager } from "@/features/replays/contexts/replayManager.context";
import { ReplaySelectComponent } from "../../components/replaySelect/replaySelect.component";
import { PeerListComponent } from "../../components/peerList/peerList.component";
import { usePeersByReplayQuery } from "../../queries/usePeersByReplay.query";
import { useCallback, useState } from "react";
import type { PeerType } from "../../types/peer.type";
import * as S from "./peers.page.style";

export function PeersPage() {
  const replayManager = useReplayManager();
  const replays = replayManager.replays;

  const [selectedReplayId, setSelectedReplayId] = useState<string | null>(null);
  const [selectedPeerId, setSelectedPeerId] = useState<string | null>(null);

  const activeReplay = replays.find((replay) => replay.id === selectedReplayId) ?? replays[0] ?? null;
  const activeReplayId = activeReplay?.id ?? null;

  const peersQuery = usePeersByReplayQuery(activeReplayId);
  const peers = peersQuery.data?.pages.flatMap((page) => page.peers) ?? [];
  const selectedPeer = peers.find((peer) => peer.id === selectedPeerId) ?? null;

  const { fetchNextPage, hasNextPage, isError, isFetchingNextPage, isPending, refetch } = peersQuery;

  const handleReplayChange = useCallback((replayId: string) => {
    setSelectedReplayId(replayId);
    setSelectedPeerId(null);
  }, []);

  const handlePeerSelect = useCallback((peer: PeerType) => {
    setSelectedPeerId(peer.id);
  }, []);

  const handleBack = useCallback(() => {
    setSelectedPeerId(null);
  }, []);

  const handleLoadMore = useCallback(() => {
    void fetchNextPage();
  }, [fetchNextPage]);

  if (selectedPeer !== null && activeReplay !== null) {
    return (
      <S.Page aria-label="Detalhes do peer selecionado">
        <PeerDetailsComponent peer={selectedPeer} replay={activeReplay} onBack={handleBack} />
      </S.Page>
    );
  }

  return (
    <S.Page aria-label="Peers conectados">
      <S.Header>
        <S.HeaderText>
          <S.Title>Peers</S.Title>
          <S.Description>Selecione um replay e consulte os peers conectados a ele.</S.Description>
        </S.HeaderText>
      </S.Header>

      <S.Toolbar>
        <ReplaySelectComponent replays={replays} value={activeReplayId} onChange={handleReplayChange} />
      </S.Toolbar>

      <PeerListComponent
        selectedPeerId={selectedPeerId}
        replays={replays}
        isError={isError}
        isPending={isPending}
        refetch={refetch}
        peers={peers}
        onSelect={handlePeerSelect}
      />
      {hasNextPage && (
        <S.LoadMoreButton type="button" onClick={handleLoadMore} disabled={isFetchingNextPage}>
          {isFetchingNextPage ? "Carregando..." : "Carregar mais"}
        </S.LoadMoreButton>
      )}
    </S.Page>
  );
}
