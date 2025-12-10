import type Lobby from "@/model/lobby.ts";
import axios from "axios";
import keycloak from "@/auth/keycloak.ts";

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


export async function sendLobbyInvite(lobbyId: string, invitedId: string) {
    const {data: lobby} = await axios.post<Lobby>(`/api/lobby/${lobbyId}/join`, {}, {
        headers: {
            Authorization: `Bearer ${keycloak.token}`
        }
    })
}