import axios from "axios";
import keycloak from "@/auth/keycloak.ts";
import type {LobbyInvite} from "@/model/lobbyInvite.ts";
import type {LobbyInviteSend} from "@/model/lobbyInviteSend.ts";
import type {Lobby, LobbyPrivacySetter} from "@/model/lobby.ts";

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


export async function createLobby(gameId: string) {
    return await axios.post<Lobby>(`/api/lobby/${gameId}/game`,
        {},
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        })
}


export async function leaveLobby(lobbyId: string) {
    return await axios.post<Lobby>(`/api/lobby/${lobbyId}/leave`,
        {},
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        })
}

export async function setLobbyPrivacy(lobbyPrivacySetter: LobbyPrivacySetter) {
    if (lobbyPrivacySetter.privateLobby) {
        return setLobbyPrivate(lobbyPrivacySetter.id)
    } else {
        return setLobbyPublic(lobbyPrivacySetter.id)
    }
}

export async function setLobbyPrivate(id: string) {
    return await axios.post<Lobby>(`/api/lobby/${id}/private`,
        {},
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        })
}

export async function setLobbyPublic(id: string) {
    return await axios.post<Lobby>(`/api/lobby/${id}/public`,
        {},
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        })
}

export async function addBot(lobbyId: string) {
    return await axios.patch<Lobby>(`/api/lobby/${lobbyId}/addBot`,
        {},
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        }
        )
}

export async function removeBot(lobbyId: string) {
    return await axios.patch<Lobby>(`/api/lobby/${lobbyId}/removeBot`,
        {},
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        }
    )
}

export async function isPlayerPartOfLobby() {
    const {data: lobbies} = await axios.get<Lobby[]>(`/api/lobby/partOfLobby`, {
        headers: {
            Authorization: `Bearer ${keycloak.token}`
        }
    })
    return lobbies
}


export async function isPartOfLobby(lobbyId: string) {
    const {data: partOfLobby} = await axios.get<boolean>(`/api/lobby/${lobbyId}/isPartOfLobby`, {
        headers: {
            Authorization: `Bearer ${keycloak.token}`
        }
    })
    return partOfLobby
}

export async function getLobbyInvitesOfLobby(lobbyId: string) {
    const {data: lobbyInvites} = await axios.get<LobbyInvite[]>(`/api/lobby-invite/${lobbyId}/lobbyInvites`,
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        })
    return lobbyInvites
}