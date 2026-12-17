import { formatConnectedAt, formatPublicKeyPreview } from "../../utils/peer.util";
import type { PeerType } from "../../types/peer.type";
import { ChevronRight, UserRound } from "lucide-react";
import { useTranslation } from "react-i18next";
import * as S from "./peerItem.component.style";

interface InterfacePeerItemProps {
  onSelect: (peer: PeerType) => void;
  isSelected: boolean;
  isOwnPeer: boolean;
  isStored: boolean;
  peer: PeerType;
}

export function PeerItemComponent({ peer, isSelected, isOwnPeer, isStored, onSelect }: InterfacePeerItemProps) {
  const { t } = useTranslation("peers");

  function getDisabledTitle(): string | undefined {
    if (isOwnPeer) return t("ITEM.DISABLED_OWN");
    if (isStored) return t("ITEM.DISABLED_STORED");
    return undefined;
  }

  const disabledTitle = getDisabledTitle();

  return (
    <S.ItemButton
      type="button"
      $isSelected={isSelected}
      disabled={isOwnPeer || isStored}
      title={disabledTitle}
      aria-pressed={isSelected}
      onClick={() => onSelect(peer)}
    >
      <S.Avatar>
        <UserRound size={18} />
      </S.Avatar>

      <S.ItemMain>
        <S.PublicKey title={peer.publicKey}>{formatPublicKeyPreview(peer.publicKey)}</S.PublicKey>
        <S.ItemMeta>{t("ITEM.CONNECTED_AT", { date: formatConnectedAt(peer.connectedAt) })}</S.ItemMeta>
      </S.ItemMain>

      <S.ItemChevron $isSelected={isSelected}>
        <ChevronRight size={16} />
      </S.ItemChevron>
    </S.ItemButton>
  );
}
