import { getPeerDisplayName, getPeerInitials } from "../../utils/conversationDisplay.util";
import type { InterfaceStoredPeer } from "@/features/peers/types/storedPeer.type";
import * as S from "./conversationPanelHeader.component.style";

interface InterfaceConversationPanelHeaderProps {
  peer: InterfaceStoredPeer;
  connectionLabel: string;
  onBack: () => void;
}

export function ConversationPanelHeaderComponent(props: InterfaceConversationPanelHeaderProps) {
  const { peer, connectionLabel, onBack } = props;

  const displayName = getPeerDisplayName(peer);

  return (
    <S.Header>
      <S.HeaderLeft>
        <S.BackButton type="button" onClick={onBack} aria-label="Voltar para a lista de contatos">
          ←
        </S.BackButton>

        <S.Avatar aria-hidden="true">
          <S.AvatarText>{getPeerInitials(peer)}</S.AvatarText>
        </S.Avatar>

        <S.HeaderInfo>
          <S.HeaderName>{displayName}</S.HeaderName>
          <S.HeaderStatus>{connectionLabel}</S.HeaderStatus>
        </S.HeaderInfo>
      </S.HeaderLeft>
    </S.Header>
  );
}
