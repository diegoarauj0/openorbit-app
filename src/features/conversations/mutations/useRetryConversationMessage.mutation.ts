import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LoggerService } from "@/shared/services/logger.service";
import { ValidationError } from "@/shared/errors";
import type { InterfaceStoredPeer } from "@/features/peers/types/storedPeer.type";
import type { InterfaceStoredMessage } from "../types/storedMessage.type";
import { conversationMessageService } from "../services/conversationMessage.service";
import { conversationMessagesQueryKey } from "../queries/useConversationMessagesInfinite.query";

const logger = new LoggerService("useRetryConversationMessageMutation");

interface UseRetryConversationMessageMutationOptions {
  peer: InterfaceStoredPeer | null;
}

export function useRetryConversationMessageMutation({ peer }: UseRetryConversationMessageMutationOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (message: InterfaceStoredMessage) => {
      if (peer === null) {
        throw new ValidationError("Peer is required to retry a message.");
      }

      return conversationMessageService.retrySendMessage(message, peer);
    },
    onSuccess: async (storedMessage) => {
      await queryClient.invalidateQueries({
        queryKey: conversationMessagesQueryKey(storedMessage.conversationId),
      });
    },
    onError: async (error, message) => {
      logger.error("Falha ao reenviar mensagem.", {
        messageId: message.id,
        conversationId: message.conversationId,
        error,
      });
      await queryClient.invalidateQueries({
        queryKey: conversationMessagesQueryKey(message.conversationId),
      });
    },
  });
}
