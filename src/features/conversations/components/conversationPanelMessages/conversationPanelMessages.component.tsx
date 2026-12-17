import type { InterfaceDecryptedMessage } from "../../hooks/useDecryptedConversationMessages.hook";
import { formatMessageTime } from "../../utils/conversationDisplay.util";
import * as S from "./conversationPanelMessages.component.style";
import { Dot } from "lucide-react";

interface InterfaceConversationPanelMessagesProps {
  onRetry: (message: InterfaceDecryptedMessage) => void;
  messages: InterfaceDecryptedMessage[];
  localPublicKey: string | null;
  isFetchingNextPage: boolean;
  onLoadMore: () => void;
  hasNextPage: boolean;
  isPending: boolean;
  isError: boolean;
}

function getStatusLabel(message: InterfaceDecryptedMessage, isOwn: boolean): string | null {
  if (!isOwn) return null;
  if (message.status === "pending") return "Enviando...";
  if (message.status === "failed") return "Falha no envio";
  return "Enviada";
}

export function ConversationPanelMessagesComponent(props: InterfaceConversationPanelMessagesProps) {
  const { messages, localPublicKey, isPending, isError, hasNextPage, isFetchingNextPage, onLoadMore, onRetry } = props;

  const hasMessages = messages.length > 0;

  return (
    <S.MessagesArea>
      {isPending ? <S.StateMessage>Carregando mensagens...</S.StateMessage> : null}

      {isError ? <S.StateMessage>Não foi possível carregar as mensagens.</S.StateMessage> : null}

      {!isPending && !isError && hasNextPage ? (
        <S.LoadMoreButton type="button" onClick={onLoadMore} disabled={isFetchingNextPage}>
          {isFetchingNextPage ? "Carregando..." : "Carregar mensagens anteriores"}
        </S.LoadMoreButton>
      ) : null}

      {!isPending && !isError && !hasMessages ? <S.StateMessage>Nenhuma mensagem ainda.</S.StateMessage> : null}

      {messages.map((message) => {
        const isOwn = localPublicKey !== null && message.author === localPublicKey;
        const statusLabel = getStatusLabel(message, isOwn);

        return (
          <S.MessageRow key={message.id} $isOwn={isOwn}>
            <S.MessageBubble $isOwn={isOwn}>
              <S.MessageText>{message.decryptedContent}</S.MessageText>
              <S.MessageTime>
                <span>{formatMessageTime(message.receivedAt)}</span>
                {statusLabel ? (
                  <>
                    <Dot size={14} aria-hidden="true" />
                    <span>{statusLabel}</span>
                  </>
                ) : null}
              </S.MessageTime>
              {isOwn && message.status === "failed" ? (
                <S.RetryButton type="button" onClick={() => onRetry(message)}>
                  Tentar novamente
                </S.RetryButton>
              ) : null}
            </S.MessageBubble>
          </S.MessageRow>
        );
      })}
    </S.MessagesArea>
  );
}
