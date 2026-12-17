import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { LoggerService } from "@/shared/services/logger.service";
import type { InterfaceStoredPeer } from "@/features/peers/types/storedPeer.type";
import type { InterfaceStoredMessage } from "../types/storedMessage.type";
import { conversationMessageService } from "../services/conversationMessage.service";

const logger = new LoggerService("useDecryptedConversationMessages");

export interface InterfaceDecryptedMessage extends InterfaceStoredMessage {
  decryptedContent: string;
}

interface UseDecryptedConversationMessagesOptions {
  conversationId: string | null;
  messages: InterfaceStoredMessage[];
  peer: InterfaceStoredPeer | null;
}

export function useDecryptedConversationMessages({
  conversationId,
  messages,
  peer,
}: UseDecryptedConversationMessagesOptions): InterfaceDecryptedMessage[] {
  const symmetricKey = peer?.symmetricKey?.trim() ?? "";
  const canDecrypt = symmetricKey.length > 0;
  const messagesKey = useMemo(() => messages.map((message) => `${message.id}:${message.hash}`).join("|"), [messages]);

  const query = useQuery<InterfaceDecryptedMessage[]>({
    queryKey: ["conversation-messages-decrypted", conversationId, symmetricKey, messagesKey],
    enabled: conversationId !== null,
    queryFn: async () => {
      if (!canDecrypt) {
        return messages.map((message) => ({
          ...message,
          decryptedContent: "[Chave simétrica indisponível]",
        }));
      }

      return Promise.all(
        messages.map(async (message) => {
          try {
            const decryptedContent = await conversationMessageService.decryptMessageContent(message, symmetricKey);
            return { ...message, decryptedContent };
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

  return query.data ?? [];
}
