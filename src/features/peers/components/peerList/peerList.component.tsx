import { usePeerPairKeyContext } from "@/features/auth/contexts/peerPairKey.context";
import { PeerItemComponent } from "../peerItem/peerItem.component";
import type { PeerType } from "../../types/peer.type";
import { toHex } from "@/shared/utils/bytes.util";
import { useTranslation } from "react-i18next";
import * as S from "./peerList.component.style";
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
  const { t } = useTranslation("peers");

  const ownPublicKey = useMemo(() => (peerPairKey?.publicKey ? toHex(peerPairKey.publicKey) : null), [peerPairKey]);

  return (
    <S.PeerList>
      <S.PeerListHeader>
        <S.Title>{t("LIST.TITLE")}</S.Title>
        <S.Badge>{t(peers.length === 1 ? "LIST.BADGE_ONE" : "LIST.BADGE_OTHER", { count: peers.length })}</S.Badge>
      </S.PeerListHeader>

      {peers.length === 0 ? (
        <S.EmptyList>{t("LIST.EMPTY")}</S.EmptyList>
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
