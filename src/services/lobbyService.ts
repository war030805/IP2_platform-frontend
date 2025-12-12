import type Lobby from "@/model/lobby.ts";
import axios from "axios";
import keycloak from "@/auth/keycloak.ts";
import type {LobbyInvite} from "@/model/lobbyInvite.ts";
import type {LobbyInviteSend} from "@/model/lobbyInviteSend.ts";

export async function getAllLobbiesByGameId(gameId: string | null) {
    const {data: lobbies} = await axios.get<Lobby[]>(`/api/lobby/${gameId}/game`, {
        headers: {
            Authorization: `Bearer ${keycloak.token}`
        }
    })
    return lobbies
}

export async function joinLobby(lobbyId: string) {
    const {data: lobby} = await axios.post<Lobby>(`/api/lobby/${lobbyId}/join`, {}, {
        headers: {
            Authorization: `Bearer ${keycloak.token}`
        }
    })
    return lobby
}


export async function getLobbyById(lobbyId: string) {
    const {data: lobby} = await axios.get<Lobby>(`/api/lobby/${lobbyId}`, {
        headers: {
            Authorization: `Bearer ${keycloak.token}`
        }
    })
    return lobby
}


export async function sendLobbyInvite(data: LobbyInviteSend) {
    const {data: lobbyInvite} = await axios.post<LobbyInvite>(`/api/lobby-invite`, data,
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        })
    return lobbyInvite
}