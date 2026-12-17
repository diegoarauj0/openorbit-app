import type { InterfaceDecryptedMessage } from "../../hooks/useDecryptedConversationMessages.hook";
import { formatMessageTime } from "../../utils/conversationDisplay.util";
import { useTranslation } from "react-i18next";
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

export function ConversationPanelMessagesComponent(props: InterfaceConversationPanelMessagesProps) {
  const { messages, localPublicKey, isPending, isError, hasNextPage, isFetchingNextPage, onLoadMore, onRetry } = props;
  const { t } = useTranslation("conversations");

  const hasMessages = messages.length > 0;

  function getStatusLabel(message: InterfaceDecryptedMessage, isOwn: boolean): string | null {
    if (!isOwn) return null;
    if (message.status === "pending") return t("MESSAGES.STATUS_SENDING");
    if (message.status === "failed") return t("MESSAGES.STATUS_FAILED");
    return t("MESSAGES.STATUS_SENT");
  }

  return (
    <S.MessagesArea>
      {isPending ? <S.StateMessage>{t("MESSAGES.LOADING")}</S.StateMessage> : null}

      {isError ? <S.StateMessage>{t("MESSAGES.LOAD_ERROR")}</S.StateMessage> : null}

      {!isPending && !isError && hasNextPage ? (
        <S.LoadMoreButton type="button" onClick={onLoadMore} disabled={isFetchingNextPage}>
          {isFetchingNextPage ? t("MESSAGES.LOADING_MORE") : t("MESSAGES.LOAD_MORE")}
        </S.LoadMoreButton>
      ) : null}

      {!isPending && !isError && !hasMessages ? <S.StateMessage>{t("MESSAGES.EMPTY")}</S.StateMessage> : null}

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
                  {t("MESSAGES.RETRY")}
                </S.RetryButton>
              ) : null}
            </S.MessageBubble>
          </S.MessageRow>
        );
      })}
    </S.MessagesArea>
  );
}
