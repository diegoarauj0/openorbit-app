import { useInfiniteQuery } from "@tanstack/react-query";
import { ValidationError } from "@/shared/errors";
import { messageStorageService, type InterfaceConversationMessagesPage } from "../services/messageStorage.service";
import { CONVERSATION_MESSAGE_PAGE_SIZE } from "../utils/conversation.util";

export function conversationMessagesQueryKey(conversationId: string): ["conversation-messages", string] {
  return ["conversation-messages", conversationId];
}

export function useConversationMessagesInfiniteQuery(conversationId: string | null) {
  return useInfiniteQuery<InterfaceConversationMessagesPage>({
    queryKey: conversationMessagesQueryKey(conversationId ?? ""),
    initialPageParam: 0,
    enabled: conversationId !== null,
    queryFn: async ({ pageParam }) => {
      if (conversationId === null) {
        throw new ValidationError("Conversation id is required to load messages.");
      }

      return messageStorageService.getByConversationIdPage({
        conversationId,
        offset: typeof pageParam === "number" ? pageParam : 0,
        limit: CONVERSATION_MESSAGE_PAGE_SIZE,
      });
    },
    getNextPageParam: (lastPage) => lastPage.nextOffset,
  });
}
