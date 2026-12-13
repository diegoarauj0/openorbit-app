import { formatConnectedAt, formatPublicKeyPreview } from "../../utils/peer.util";
import type { PeerType } from "../../types/peer.type";
import { ChevronRight, UserRound } from "lucide-react";
import * as S from "./peerItem.component.styled";

interface InterfacePeerItemProps {
  onSelect: (peer: PeerType) => void;
  isSelected: boolean;
  isOwnPeer: boolean;
  isStored: boolean;
  peer: PeerType;
}

function getDisabledTitle(isOwnPeer: boolean, isStored: boolean): string | undefined {
  if (isOwnPeer) return "Este peer é você e não pode ser selecionado.";
  if (isStored) return "Este peer já está salvo e não pode ser selecionado.";
  return undefined;
}

export function PeerItemComponent({ peer, isSelected, isOwnPeer, isStored, onSelect }: InterfacePeerItemProps) {
  const disabledTitle = getDisabledTitle(isOwnPeer, isStored);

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
        <S.ItemMeta>Conectado em {formatConnectedAt(peer.connectedAt)}</S.ItemMeta>
      </S.ItemMain>

      <S.ItemChevron $isSelected={isSelected}>
        <ChevronRight size={16} />
      </S.ItemChevron>
    </S.ItemButton>
  );
}
