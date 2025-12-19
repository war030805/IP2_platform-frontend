export type ChatMessage = {
    messageId: string;
    chatId: string;
    messageText: string;
    sendTime: Date;
    sender: string;
    chatType: ChatType
}


export type SendChatMessage= Omit<ChatMessage, 'messageId' | 'sendTime' | 'sender'>

export type ChatType = "FRIENDS" | "LOBBY"


export const FriendsChatType= "FRIENDS"
export const LobbyChatType= "LOBBY"
