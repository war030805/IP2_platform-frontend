export interface Lobby {
    id: string;
    gameId: string;
    hostId: string;
    lobbyStatus: string;
    maxPlayers: number;
    minPlayers: number;
    members: string[];
    toGameUrl: string;
    privateLobby: boolean;
    botCount: number;
}


export type CreateLobby = Omit<Lobby, 'lobbyStatus' | 'id' | 'maxPlayers' | 'minPlayers' | 'members' | 'toGameUrl'>


export type LobbyPrivacySetter= Omit<Lobby,
    'lobbyStatus' |
    'maxPlayers' |
    'minPlayers' |
    'members' |
    'toGameUrl' |
    'gameId' |
    'botCount' |
    'hostId' >