export default interface Lobby {
    id: string;
    gameId: string;
    hostId: string;
    lobbyStatus: string;
    maxPlayers: number;
    minPlayers: number;
    members: string[];
    toGameUrl: string;
}