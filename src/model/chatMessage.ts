export type ChatMessage = {
    messageId: string;
    chatId: string;
    messageText: string;
    sendTime: Date;
    sender: string;
    chatType: ChatType;
    messageType: MessageType;
}


export type SendChatMessage= Omit<ChatMessage, 'messageId' | 'sendTime' | 'sender' | 'messageType' >

export type ChatType = "FRIENDS" | "LOBBY"

export type MessageType = "PERSON" | "SYSTEM"


export const FriendsChatType= "FRIENDS"
export const LobbyChatType= "LOBBY"



export function sendMessageTimeToHourAndMinutes(message: ChatMessage) {
    return new Date(message.sendTime).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
    });
}