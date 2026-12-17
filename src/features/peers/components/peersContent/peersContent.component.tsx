import { PeerListComponent } from "../peerList/peerList.component";
import type { PeerType } from "../../types/peer.type";
import { useTranslation } from "react-i18next";
import * as S from "./peersContent.component.style";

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
  const { t } = useTranslation("peers");

  if (!hasReplays) {
    return <S.StatePanel>{t("CONTENT.NO_REPLAYS")}</S.StatePanel>;
  }

  if (isPending) {
    return <S.StatePanel>{t("CONTENT.LOADING")}</S.StatePanel>;
  }

  if (isError) {
    return (
      <S.StatePanel>
        {t("CONTENT.FETCH_ERROR")}
        <S.RetryButton type="button" onClick={onRetry}>
          {t("CONTENT.RETRY")}
        </S.RetryButton>
      </S.StatePanel>
    );
  }

  const loadMoreFooter = hasNextPage ? (
    <S.LoadMoreButton type="button" onClick={onLoadMore} disabled={isFetchingNextPage}>
      {isFetchingNextPage ? t("CONTENT.LOADING_MORE") : t("CONTENT.LOAD_MORE")}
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
