import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LoggerService } from "@/shared/services/logger.service";
import { ValidationError } from "@/shared/errors";
import type { InterfaceStoredPeer } from "@/features/peers/types/storedPeer.type";
import { conversationMessageService } from "../services/conversationMessage.service";
import { conversationMessagesQueryKey } from "../queries/useConversationMessagesInfinite.query";

const logger = new LoggerService("useSendConversationMessageMutation");

interface InterfaceSendConversationMessageInput {
  content: string;
}

interface UseSendConversationMessageMutationOptions {
  peer: InterfaceStoredPeer | null;
}

export function useSendConversationMessageMutation({ peer }: UseSendConversationMessageMutationOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: InterfaceSendConversationMessageInput) => {
      if (peer === null) {
        throw new ValidationError("Peer is required to send a message.");
      }

      return conversationMessageService.sendMessage({ peer, content: input.content });
    },
    onSuccess: async (storedMessage) => {
      await queryClient.invalidateQueries({
        queryKey: conversationMessagesQueryKey(storedMessage.conversationId),
      });
    },
    onError: (error, input) => {
      logger.error("Falha ao enviar mensagem.", { peerId: peer?.id, error, contentLength: input.content.length });
    },
  });
}
