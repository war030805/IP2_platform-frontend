export interface Lobby {
    id: string;
    gameId: string;
    hostId: string;
    lobbyStatus: string;
    maxPlayers: number;
    minPlayers: number;
    members: string[];
    toGameUrl: string;
}


export type CreateLobby = Omit<Lobby, 'lobbyStatus' | 'id' | 'maxPlayers' | 'minPlayers' | 'members' | 'toGameUrl'>