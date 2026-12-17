import { ConversationPanelEmptyStateComponent } from "../conversationPanelEmptyState/conversationPanelEmptyState.component";
import { getRetrySendErrorMessage, getSendConversationErrorMessage } from "../../utils/conversationErrorMessage.util";
import { ConversationPanelMessagesComponent } from "../conversationPanelMessages/conversationPanelMessages.component";
import { ConversationPanelComposerComponent } from "../conversationPanelComposer/conversationPanelComposer.component";
import { ConversationPanelHeaderComponent } from "../conversationPanelHeader/conversationPanelHeader.component";
import { useConversationMessagesInfiniteQuery } from "../../queries/useConversationMessagesInfinite.query";
import { useRetryConversationMessageMutation } from "../../mutations/useRetryConversationMessage.mutation";
import { useSendConversationMessageMutation } from "../../mutations/useSendConversationMessage.mutation";
import { useDecryptedConversationMessages } from "../../hooks/useDecryptedConversationMessages.hook";
import type { InterfaceStoredPeer } from "@/features/peers/types/storedPeer.type";
import { notificationService } from "@/shared/services/notification.service";
import { useConversationPanel } from "../../hooks/useConversationPanel.hook";
import { getPeerDisplayName } from "../../utils/conversationDisplay.util";
import { useMemo, useState, type SubmitEvent } from "react";
import { useTranslation } from "react-i18next";
import * as S from "./conversationPanel.component.style";

interface InterfaceConversationPanelProps {
  peer: InterfaceStoredPeer | null;
  isHiddenOnMobile: boolean;
  onBack: () => void;
}

type VisibleMessage = ReturnType<typeof useDecryptedConversationMessages>[number];

export function ConversationPanelComponent({ peer, isHiddenOnMobile, onBack }: InterfaceConversationPanelProps) {
  const [draftMessage, setDraftMessage] = useState("");
  const { t } = useTranslation("conversations");

  const { canSendMessage, connectionLabel, conversationId, localPublicKey } = useConversationPanel({ peer });
  const messagesQuery = useConversationMessagesInfiniteQuery(conversationId);
  const sendMessageMutation = useSendConversationMessageMutation({ peer });
  const retrySendMutation = useRetryConversationMessageMutation({ peer });

  const messages = useMemo(() => {
    const pages = messagesQuery.data?.pages ?? [];
    return pages.toReversed().flatMap((page) => page.messages);
  }, [messagesQuery.data]);

  const visibleMessages = useDecryptedConversationMessages({ conversationId, messages, peer });

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();

    const content = draftMessage.trim();
    const canSubmit = peer !== null && content.length > 0 && !sendMessageMutation.isPending;
    if (!canSubmit) return;

    try {
      await sendMessageMutation.mutateAsync({ content });
      setDraftMessage("");
    } catch (error) {
      notificationService.error(getSendConversationErrorMessage(error));
    }
  }

  async function handleRetry(message: VisibleMessage): Promise<void> {
    try {
      await retrySendMutation.mutateAsync(message);
    } catch (error) {
      notificationService.error(getRetrySendErrorMessage(error));
    }
  }

  if (!peer) {
    return (
      <S.Panel $isHiddenOnMobile={isHiddenOnMobile} aria-label={t("PANEL.ARIA_NO_SELECTION")}>
        <ConversationPanelEmptyStateComponent />
      </S.Panel>
    );
  }

  return (
    <S.Panel
      $isHiddenOnMobile={isHiddenOnMobile}
      aria-label={t("PANEL.ARIA_CONVERSATION_WITH", { name: getPeerDisplayName(peer) })}
    >
      <ConversationPanelHeaderComponent peer={peer} connectionLabel={connectionLabel} onBack={onBack} />

      <ConversationPanelMessagesComponent
        messages={visibleMessages}
        localPublicKey={localPublicKey}
        isPending={messagesQuery.isPending}
        isError={messagesQuery.isError}
        hasNextPage={messagesQuery.hasNextPage}
        isFetchingNextPage={messagesQuery.isFetchingNextPage}
        onLoadMore={() => void messagesQuery.fetchNextPage()}
        onRetry={(message) => void handleRetry(message)}
      />

      <ConversationPanelComposerComponent
        draftMessage={draftMessage}
        canSendMessage={canSendMessage}
        isPending={sendMessageMutation.isPending}
        onDraftMessageChange={setDraftMessage}
        onSubmit={handleSubmit}
      />
    </S.Panel>
  );
}
