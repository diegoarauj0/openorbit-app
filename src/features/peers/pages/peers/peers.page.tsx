import { useReplayManagerContext } from "@/features/replays/contexts/replayManager.context";
import { PeerDetailsComponent } from "../../components/peerDetails/peerDetails.component";
import { PeersContentComponent } from "../../components/peersContent/peersContent.component";
import { ReplaySelectComponent } from "../../components/replaySelect/replaySelect.component";
import { usePeersByReplayQuery } from "../../queries/usePeersByReplay.query";
import { useStoredPeersQuery } from "../../queries/useStoredPeers.query";
import type { PeerType } from "../../types/peer.type";
import { useMemo, useState } from "react";
import * as S from "./peers.page.styled";

export function PeersPage() {
  const { replays } = useReplayManagerContext();
  const { data: storedPeers } = useStoredPeersQuery();

  const [selectedReplayId, setSelectedReplayId] = useState<string | null>(null);
  const [selectedPeerId, setSelectedPeerId] = useState<string | null>(null);

  const activeReplay = replays.find((replay) => replay.id === selectedReplayId) ?? replays[0] ?? null;

  const { data, fetchNextPage, hasNextPage, isError, isFetchingNextPage, isPending, refetch } = usePeersByReplayQuery(
    activeReplay?.id ?? null,
  );

  const peers = useMemo(() => data?.pages.flatMap((page) => page.peers) ?? [], [data]);

  const storedPeerPublicKeys = useMemo(
    () => new Set((storedPeers ?? []).map(({ publicKey }) => publicKey)),
    [storedPeers],
  );

  const selectedPeer = useMemo(() => {
    if (!selectedPeerId) return null;

    const peer = peers.find((item) => item.id === selectedPeerId);
    if (!peer || storedPeerPublicKeys.has(peer.publicKey)) return null;

    return peer;
  }, [peers, selectedPeerId, storedPeerPublicKeys]);

  function handleReplayChange(replayId: string) {
    setSelectedReplayId(replayId);
    setSelectedPeerId(null);
  }

  function handlePeerSelect(peer: PeerType) {
    if (storedPeerPublicKeys.has(peer.publicKey)) return;
    setSelectedPeerId(peer.id);
  }

  function handleBack() {
    setSelectedPeerId(null);
  }

  function handleLoadMore() {
    void fetchNextPage();
  }

  function handleRetry() {
    void refetch();
  }

  const isShowingDetails = selectedPeer !== null && activeReplay !== null;

  return (
    <S.Page aria-label={isShowingDetails ? "Detalhes do peer selecionado" : "Peers conectados"}>
      <S.Header $isHiddenOnMobile={isShowingDetails}>
        <S.HeaderText>
          <S.Title>Peers</S.Title>
          <S.Description>Selecione um replay e consulte os peers conectados a ele.</S.Description>
        </S.HeaderText>

        <S.HeaderControl>
          <ReplaySelectComponent replays={replays} value={activeReplay?.id ?? null} onChange={handleReplayChange} />
        </S.HeaderControl>
      </S.Header>

      <S.ContentGrid $hasSelection={isShowingDetails}>
        <S.ListPane $isHiddenOnMobile={isShowingDetails}>
          <PeersContentComponent
            hasReplays={replays.length > 0}
            isPending={isPending}
            isError={isError}
            peers={peers}
            selectedPeerId={selectedPeer?.id ?? null}
            storedPeerPublicKeys={storedPeerPublicKeys}
            hasNextPage={hasNextPage}
            isFetchingNextPage={isFetchingNextPage}
            onSelectPeer={handlePeerSelect}
            onRetry={handleRetry}
            onLoadMore={handleLoadMore}
          />
        </S.ListPane>

        {selectedPeer && activeReplay && (
          <S.DetailsPane>
            <PeerDetailsComponent peer={selectedPeer} replay={activeReplay} onBack={handleBack} />
          </S.DetailsPane>
        )}
      </S.ContentGrid>
    </S.Page>
  );
}
