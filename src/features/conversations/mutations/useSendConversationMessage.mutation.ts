import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notificationService } from "@/shared/services/notification.service";
import type { InterfaceStoredPeer } from "@/features/peers/types/storedPeer.type";
import { conversationMessageService, type InterfaceSendConversationMessageInput } from "../services/conversationMessage.service";
import { conversationMessagesQueryKey } from "../queries/useConversationMessagesInfinite.query";

interface InterfaceUseSendConversationMessageMutationInput {
  peer: InterfaceStoredPeer;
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
      console.error("[useSendConversationMessageMutation] Failed to send message", error);
      notificationService.error(error instanceof Error ? error.message : "Não foi possível enviar a mensagem.");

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
