import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notificationService } from "@/shared/services/notification.service";
import type { InterfaceStoredPeer } from "@/features/peers/types/storedPeer.type";
import { conversationMessageService, type InterfaceSendConversationMessageInput } from "../services/conversationMessage.service";
import { conversationMessagesQueryKey } from "../queries/useConversationMessagesInfinite.query";
import { LoggerService } from "@/shared/services/logger.service";

const logger = new LoggerService("SendConversationMessageMutation");

interface InterfaceUseSendConversationMessageMutationInput {
  peer: InterfaceStoredPeer;
}

function getSendErrorMessage(error: unknown): string {
  if (!(error instanceof Error)) return "Não foi possível enviar a mensagem.";

  const message = error.message;
  if (/symmetric key is missing|signature key is missing|new handshake/i.test(message)) {
    return "Handshake incompleto ou inválido. Faça um novo handshake com este contato.";
  }
  if (/No reachable replay found|not connected|unauthenticated/i.test(message)) {
    return "Não há replay conectado/autenticado para entregar a mensagem. Verifique a conexão.";
  }
  if (/timed out|timeout/i.test(message)) {
    return "Tempo limite ao enviar a mensagem. Tente novamente.";
  }
  if (/Local peer key pair is not configured/i.test(message)) {
    return "Chave local não configurada. Configure sua identidade antes de enviar mensagens.";
  }
  if (/No valid parent message was found/i.test(message)) {
    return "Não foi possível organizar a mensagem na conversa local. Tente novamente.";
  }

  return message || "Não foi possível enviar a mensagem.";
}

export function useSendConversationMessageMutation(input: InterfaceUseSendConversationMessageMutationInput) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (message: Pick<InterfaceSendConversationMessageInput, "content">) => {
      return conversationMessageService.sendMessage({
        peer: input.peer,
        content: message.content,
      });
    },
    onSuccess: async (storedMessage) => {
      await queryClient.invalidateQueries({
        queryKey: conversationMessagesQueryKey(storedMessage.conversationId),
      });
    },
    onError: async (error) => {
      logger.error("Falha ao enviar mensagem.", { peerId: input.peer.id, error });
      notificationService.error(getSendErrorMessage(error));

      const localPublicKey = conversationMessageService.getLocalPublicKeyHex();

      if (localPublicKey !== null) {
        await queryClient.invalidateQueries({
          queryKey: conversationMessagesQueryKey(
            conversationMessageService.getConversationIdForPeer(input.peer.publicKey),
          ),
        });
      }
    },
  });
}
