import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import type {ChatMessage, SendChatMessage} from "@/model/chatMessage.ts";
import {getAllMessagesByFriendshipId, sendMessageToChat} from "@/services/chatService.ts";

export function useChat(friendshipId: string) {
    const { isLoading, isError, data: messages } = useQuery<ChatMessage[]>({
        queryKey: ["chat", friendshipId,'friendship'],
        queryFn: () => getAllMessagesByFriendshipId(friendshipId),
        refetchInterval: 1000,
    });

    return {
        isLoading,
        isError,
        messages,
    };
}


export function useSendMessageToChat() {
    const queryClient = useQueryClient()

    const {
        mutate,
        isPending,
        isError
    }  = useMutation({
        mutationFn: (sendChatMessage: SendChatMessage) => sendMessageToChat(sendChatMessage),
        onSuccess: (data) =>
            queryClient.invalidateQueries({ queryKey: ["chat", data.friendshipId,'friendship'] })
    });

    return {
        sendMessage: mutate,
        isPending,
        isError,
    }

}