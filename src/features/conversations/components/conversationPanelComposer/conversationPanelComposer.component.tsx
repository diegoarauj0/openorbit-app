import type { FormEventHandler } from "react";
import * as S from "./conversationPanelComposer.component.style";

interface InterfaceConversationPanelComposerProps {
  draftMessage: string;
  canSendMessage: boolean;
  isPending: boolean;
  onDraftMessageChange: (value: string) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
}

export function ConversationPanelComposerComponent({
  draftMessage,
  canSendMessage,
  isPending,
  onDraftMessageChange,
  onSubmit,
}: InterfaceConversationPanelComposerProps) {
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
