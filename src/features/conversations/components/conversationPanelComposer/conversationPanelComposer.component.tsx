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

  return (
    <S.ComposerArea onSubmit={onSubmit}>
      <S.ComposerInput
        type="text"
        placeholder={canSendMessage ? "Digite uma mensagem..." : "Handshake necessário para enviar mensagens"}
        aria-label="Digite uma mensagem"
        value={draftMessage}
        onChange={(event) => onDraftMessageChange(event.target.value)}
        disabled={!canSendMessage || isPending}
      />
      <S.SendButton
        type="submit"
        disabled={!canSendMessage || isPending || draftMessage.trim().length === 0}
        aria-label="Enviar mensagem"
      >
        {isPending ? "Enviando..." : "Enviar"}
      </S.SendButton>
    </S.ComposerArea>
  );
}
