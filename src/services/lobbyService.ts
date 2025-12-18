import axios from "axios";
import keycloak from "@/auth/keycloak.ts";
import type {LobbyInvite} from "@/model/lobbyInvite.ts";
import type {LobbyInviteSend} from "@/model/lobbyInviteSend.ts";
import type {CreateLobby, Lobby} from "@/model/lobby.ts";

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

export async function getLobbyInvitesInLast10Seconds() {
    const {data: lobbyInvites} = await axios.get<LobbyInvite[]>(`/api/lobby-invite/last10`,
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        })
    return lobbyInvites
}

export async function setInviteSeen(inviteId: string) {
    await axios.put<LobbyInvite[]>(`/api/lobby-invite/${inviteId}`,
        {},
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        })
}


export async function createLobby(createLobby: CreateLobby) {
    return await axios.post<Lobby>(`/api/lobby`,
        {createLobby},
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        })
}