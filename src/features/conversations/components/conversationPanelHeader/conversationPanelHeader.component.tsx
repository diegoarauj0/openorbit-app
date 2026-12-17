import { getPeerDisplayName, getPeerInitials } from "../../utils/conversationDisplay.util";
import type { InterfaceStoredPeer } from "@/features/peers/types/storedPeer.type";
import { useTranslation } from "react-i18next";
import * as S from "./conversationPanelHeader.component.style";
import { ArrowLeft } from "lucide-react";

interface InterfaceConversationPanelHeaderProps {
  peer: InterfaceStoredPeer;
  connectionLabel: string;
  onBack: () => void;
}

export function ConversationPanelHeaderComponent(props: InterfaceConversationPanelHeaderProps) {
  const { peer, connectionLabel, onBack } = props;
  const { t } = useTranslation("conversations");

  const displayName = getPeerDisplayName(peer);

  return (
    <S.Header>
      <S.HeaderLeft>
        <S.BackButton type="button" onClick={onBack} aria-label={t("HEADER.BACK_ARIA_LABEL")}>
          <ArrowLeft size={16} aria-hidden="true" />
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
