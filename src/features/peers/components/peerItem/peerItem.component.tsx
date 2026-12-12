import { usePeerPairKeyContext } from "@/features/auth/contexts/peerPairKey.context";
import { formatConnectedAt, formatPublicKeyPreview } from "../../utils/peer.util";
import type { PeerType } from "../../types/peer.type";
import { ChevronRight, UserRound } from "lucide-react";
import * as S from "./peerItem.component.styled";
import { toHex } from "@/shared/utils/bytes.util";

interface InterfacePeerItemProps {
  onSelect: (peer: PeerType) => void;
  isSelected: boolean;
  peer: PeerType;
}

export function PeerItemComponent({ peer, isSelected, onSelect }: InterfacePeerItemProps) {
  const { peerPairKey } = usePeerPairKeyContext();

  const isOwnPeer = peerPairKey?.publicKey ? toHex(peerPairKey?.publicKey) === peer.publicKey : false;

  return (
    <S.ItemButton
      type="button"
      $isSelected={isSelected}
      disabled={isOwnPeer}
      title={isOwnPeer ? "Este peer é você e não pode ser selecionado." : undefined}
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
