import { useTranslation } from "react-i18next";
import * as S from "./conversationPanelComposer.component.style";
import type { SubmitEventHandler } from "react";

interface InterfaceConversationPanelComposerProps {
  onDraftMessageChange: (value: string) => void;
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  canSendMessage: boolean;
  draftMessage: string;
  isPending: boolean;
}

export function ConversationPanelComposerComponent(props: InterfaceConversationPanelComposerProps) {
  const { draftMessage, canSendMessage, isPending, onDraftMessageChange, onSubmit } = props;
  const { t } = useTranslation("conversations");

  return (
    <S.ComposerArea onSubmit={onSubmit}>
      <S.ComposerInput
        type="text"
        placeholder={canSendMessage ? t("COMPOSER.PLACEHOLDER_READY") : t("COMPOSER.PLACEHOLDER_NO_HANDSHAKE")}
        aria-label={t("COMPOSER.INPUT_ARIA_LABEL")}
        value={draftMessage}
        onChange={(event) => onDraftMessageChange(event.target.value)}
        disabled={!canSendMessage || isPending}
      />
      <S.SendButton
        type="submit"
        disabled={!canSendMessage || isPending || draftMessage.trim().length === 0}
        aria-label={t("COMPOSER.SEND_ARIA_LABEL")}
      >
        {isPending ? t("COMPOSER.SENDING") : t("COMPOSER.SEND")}
      </S.SendButton>
    </S.ComposerArea>
  );
}
