import type { InterfaceStoredPeer } from "@/features/peers/types/storedPeer.type";
import { usePeerPairKeyContext } from "@/features/auth/contexts/peerPairKey.context";
import { useReplayManagerContext } from "@/features/replays/contexts/replayManager.context";
import { toHex } from "@/shared/utils/bytes.util";
import { useMemo, useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notificationService } from "@/shared/services/notification.service";
import { buildConversationId } from "../../utils/conversation.util";
import { conversationMessageService } from "../../services/conversationMessage.service";
import { useConversationMessagesInfiniteQuery } from "../../queries/useConversationMessagesInfinite.query";
import { useSendConversationMessageMutation } from "../../mutations/useSendConversationMessage.mutation";
import { conversationMessagesQueryKey } from "../../queries/useConversationMessagesInfinite.query";
import type { InterfaceStoredMessage } from "../../types/storedMessage.type";
import * as S from "./conversationPanel.component.styled";
import { LoggerService } from "@/shared/services/logger.service";

const logger = new LoggerService("ConversationPanel");

interface InterfaceConversationPanelProps {
  peer: InterfaceStoredPeer | null;
  isHiddenOnMobile: boolean;
  onBack: () => void;
}

interface InterfaceDecryptedMessage extends InterfaceStoredMessage {
  decryptedContent: string;
}

function getPeerDisplayName(peer: InterfaceStoredPeer): string {
  const name = peer.name?.trim();
  if (name) return name;
  return `Peer ${peer.id.slice(0, 8)}`;
}

function getPeerInitials(peer: InterfaceStoredPeer): string {
  const name = peer.name?.trim();
  const source = name && name.length > 0 ? name : peer.id;
  const parts = source.split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
  }

  const compact = source.replace(/\s+/g, "");
  return compact.slice(0, 2).toUpperCase();
}

function formatMessageTime(receivedAt: string): string {
  const date = new Date(receivedAt);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function ConversationPanelComponent({ peer, isHiddenOnMobile, onBack }: InterfaceConversationPanelProps) {
  const { peerPairKey } = usePeerPairKeyContext();
  const { replays } = useReplayManagerContext();
  const [draftMessage, setDraftMessage] = useState("");

  const localPublicKey = useMemo(() => {
    if (peerPairKey === null) {
      return null;
    }

    return toHex(peerPairKey.publicKey);
  }, [peerPairKey]);

  const conversationId = useMemo(() => {
    if (peer === null || localPublicKey === null) {
      return null;
    }

    return buildConversationId(localPublicKey, peer.publicKey);
  }, [peer, localPublicKey]);

  const messagesQuery = useConversationMessagesInfiniteQuery(conversationId);
  const queryClient = useQueryClient();

  const sendMessageMutation = useSendConversationMessageMutation({
    peer: peer ?? {
      id: "",
      publicKey: "",
      contact: false,
      createdAt: "",
      updatedAt: "",
    },
  });

  const retrySendMutation = useMutation({
    mutationFn: async (message: InterfaceStoredMessage) => {
      if (peer === null) {
        throw new Error("Peer is required to retry a message.");
      }

      return conversationMessageService.retrySendMessage(message, peer);
    },
    onSuccess: async (storedMessage) => {
      await queryClient.invalidateQueries({
        queryKey: conversationMessagesQueryKey(storedMessage.conversationId),
      });
    },
    onError: async (error, message) => {
      logger.error("Falha ao reenviar mensagem.", { messageId: message.id, conversationId: message.conversationId, error });
      const detail = error instanceof Error ? error.message : "";
      const friendly =
        /symmetric key is missing|signature key is missing|new handshake/i.test(detail)
          ? "Handshake incompleto ou inválido. Faça um novo handshake com este contato."
          : /No reachable replay found|not connected|unauthenticated/i.test(detail)
            ? "Não há replay conectado/autenticado para entregar a mensagem. Verifique a conexão."
            : /timed out|timeout/i.test(detail)
              ? "Tempo limite ao enviar a mensagem. Tente novamente."
              : /Only failed messages can be retried/i.test(detail)
                ? "Apenas mensagens com falha podem ser reenviadas."
                : detail || "Não foi possível reenviar a mensagem.";
      notificationService.error(friendly);
      await queryClient.invalidateQueries({
        queryKey: conversationMessagesQueryKey(message.conversationId),
      });
    },
  });

  const messages = useMemo(() => {
    const pages = messagesQuery.data?.pages ?? [];
    return [...pages].reverse().flatMap((page) => page.messages);
  }, [messagesQuery.data]);

  const canDecryptWithPeerKey = peer?.symmetricKey !== undefined && peer.symmetricKey.trim().length > 0;

  const decryptedMessagesQuery = useQuery<InterfaceDecryptedMessage[]>({
    queryKey: [
      "conversation-messages-decrypted",
      conversationId,
      peer?.symmetricKey ?? "",
      messages.map((message) => `${message.id}:${message.hash}`).join("|"),
    ],
    enabled: conversationId !== null,
    queryFn: async () => {
      if (!canDecryptWithPeerKey || peer?.symmetricKey === undefined) {
        return messages.map((message) => ({
          ...message,
          decryptedContent: "[Chave simétrica indisponível]",
        }));
      }

      const symmetricKey = peer.symmetricKey;

      return Promise.all(
        messages.map(async (message) => {
          try {
            const decryptedContent = await conversationMessageService.decryptMessageContent(message, symmetricKey);
            return {
              ...message,
              decryptedContent,
            };
          } catch (error) {
            logger.warn("Falha ao descriptografar mensagem na UI.", {
              messageId: message.id,
              conversationId: message.conversationId,
              error,
            });

            return {
              ...message,
              decryptedContent: "[Não foi possível descriptografar esta mensagem]",
            };
          }
        }),
      );
    },
  });

  const visibleMessages = decryptedMessagesQuery.data ?? [];



  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();

    if (peer === null) {
      return;
    }

    const content = draftMessage.trim();

    if (content.length === 0 || sendMessageMutation.isPending) {
      return;
    }

    try {
      await sendMessageMutation.mutateAsync({ content });
      setDraftMessage("");
    } catch {
      // The mutation already reports the error to the user.
    }
  }

  if (!peer) {
    return (
      <S.Panel $isHiddenOnMobile={isHiddenOnMobile} aria-label="Nenhuma conversa selecionada">
        <S.EmptyHeader aria-hidden="true" />
        <S.EmptyPanel>
          <S.EmptyPanelIcon aria-hidden="true">◎</S.EmptyPanelIcon>
          <S.EmptyPanelTitle>Selecione uma conversa</S.EmptyPanelTitle>
          <S.EmptyPanelDescription>Escolha um contato na lista para visualizar a conversa.</S.EmptyPanelDescription>
        </S.EmptyPanel>
      </S.Panel>
    );
  }

  const displayName = getPeerDisplayName(peer);
  const canSendMessage = peer.symmetricKey !== undefined && peer.symmetricKey.trim().length > 0 && localPublicKey !== null;
  const hasHandshake = peer.symmetricKey !== undefined && peer.symmetricKey.trim().length > 0;
  const hasAuthenticatedReplay = replays.some(
    (replay) => replay.connection.connectionStatus === "connected" && replay.auth.authenticateStatus === "authenticated",
  );
  const connectionLabel = !hasHandshake
    ? "Sem handshake"
    : !hasAuthenticatedReplay
      ? "Sem replay autenticado"
      : "Conectado para entrega";
  const hasMessages = visibleMessages.length > 0;

  return (
    <S.Panel $isHiddenOnMobile={isHiddenOnMobile} aria-label={`Conversa com ${displayName}`}>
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

      <S.MessagesArea>
        {messagesQuery.isPending ? <S.StateMessage>Carregando mensagens...</S.StateMessage> : null}

        {messagesQuery.isError ? (
          <S.StateMessage>Não foi possível carregar as mensagens.</S.StateMessage>
        ) : null}

        {!messagesQuery.isPending && !messagesQuery.isError && messagesQuery.hasNextPage ? (
          <S.LoadMoreButton
            type="button"
            onClick={() => void messagesQuery.fetchNextPage()}
            disabled={messagesQuery.isFetchingNextPage}
          >
            {messagesQuery.isFetchingNextPage ? "Carregando..." : "Carregar mensagens anteriores"}
          </S.LoadMoreButton>
        ) : null}

        {!messagesQuery.isPending && !messagesQuery.isError && !hasMessages ? (
          <S.StateMessage>Nenhuma mensagem ainda.</S.StateMessage>
        ) : null}

        {visibleMessages.map((message) => {
          const isOwn = localPublicKey !== null && message.author === localPublicKey;
          const statusLabel =
            !isOwn
              ? null
              : message.status === "pending"
                ? "Enviando..."
                : message.status === "failed"
                  ? "Falha no envio"
                  : "Enviada";

          return (
            <S.MessageRow key={message.id} $isOwn={isOwn}>
              <S.MessageBubble $isOwn={isOwn}>
                <S.MessageText>{message.decryptedContent}</S.MessageText>
                <S.MessageTime>
                  {formatMessageTime(message.receivedAt)}
                  {statusLabel ? ` · ${statusLabel}` : ""}
                </S.MessageTime>
                {isOwn && message.status === "failed" ? (
                  <S.MessageText
                    as="button"
                    type="button"
                    onClick={() => void retrySendMutation.mutateAsync(message)}
                    style={{ background: "none", border: 0, padding: 0, color: "inherit", textDecoration: "underline", cursor: "pointer", textAlign: "right" }}
                  >
                    Tentar novamente
                  </S.MessageText>
                ) : null}
              </S.MessageBubble>
            </S.MessageRow>
          );
        })}
      </S.MessagesArea>

      <S.ComposerArea onSubmit={(event) => void handleSubmit(event)}>
        <S.ComposerInput
          type="text"
          placeholder={canSendMessage ? "Digite uma mensagem..." : "Handshake necessário para enviar mensagens"}
          aria-label="Digite uma mensagem"
          value={draftMessage}
          onChange={(event) => setDraftMessage(event.target.value)}
          disabled={!canSendMessage || sendMessageMutation.isPending}
        />
        <S.SendButton
          type="submit"
          disabled={!canSendMessage || sendMessageMutation.isPending || draftMessage.trim().length === 0}
          aria-label="Enviar mensagem"
        >
          {sendMessageMutation.isPending ? "Enviando..." : "Enviar"}
        </S.SendButton>
      </S.ComposerArea>
    </S.Panel>
  );
}
