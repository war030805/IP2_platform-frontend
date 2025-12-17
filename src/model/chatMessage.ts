export type ChatMessage = {
    messageId: string;
    friendshipId: string;
    messageText: string;
    sendTime: Date;
    sender: string;
}


export type SendChatMessage= Omit<ChatMessage, 'messageId' | 'sendTime' | 'sender'>