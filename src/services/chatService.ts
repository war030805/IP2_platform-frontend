import axios from "axios";
import keycloak from "@/auth/keycloak.ts";
import type {ChatMessage, SendChatMessage} from "@/model/chatMessage.ts";

export async function getAllMessagesByFriendshipId(friendshipId: string) {
    const {data: messages} = await axios.get<ChatMessage[]>(`/api/chat/${friendshipId}/friendship`, {
        headers:{
            Authorization: `Bearer ${keycloak.token}`
        }})
    return messages;
}

export async function getAllMessagesByLobbyId(lobbyId: string) {
    const {data: messages} = await axios.get<ChatMessage[]>(`/api/chat/${lobbyId}/lobby`, {
        headers:{
            Authorization: `Bearer ${keycloak.token}`
        }})
    return messages;
}

export async function sendMessageToChat(message: SendChatMessage) {
    const { data: responseMessage } = await axios.post<ChatMessage>(
        `/api/chat`,
        message,
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        }
    );
    return responseMessage;
}