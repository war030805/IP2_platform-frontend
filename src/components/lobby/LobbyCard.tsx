
import {Loader, User, Users} from "lucide-react";
import {Button} from "@/components/ui/button.tsx";
import {useGame} from "@/hooks/game/useGame.ts";
import {useUser} from "@/hooks/user/useUser.ts";
import {useJoinLobby} from "@/hooks/lobby/useLobby.ts";
import type {Lobby} from "@/model/lobby.ts";

export interface LobbyProps {
    lobby: Lobby
}

export function LobbyCard({ lobby }: LobbyProps) {
    const {isLoading: isLoadingGame, isError: isErrorGame, game} = useGame(lobby.gameId);
    const {isLoading: isLoadingUser, isError: isErrorUser, user} = useUser(lobby.hostId);
    const {join: joinLobby, isError:isErrorJoinLobby, isPending } = useJoinLobby()

    const isLoading = isLoadingGame || isLoadingUser || isPending;
    const isError = isErrorGame || isErrorUser || isErrorJoinLobby;

    if (isError) {
        return <div>error</div>
    }
    if (isLoading) {
        return <Loader/>;
    }

    return (
        <div className="flex items-center justify-between p-5 bg-[var(--card)] border-1 border-slate-700 rounded-lg">
            <div className="flex flex-col">
                <h2 className="text-lg">{game?.name}</h2>
                <div className="flex gap-5 text-sm text-gray-500  ">
                    <div className="flex gap-1 items-center"><User size={16}/> Host: {user?.displayName}</div>
                    <div className="flex gap-1 items-center"><Users size={16} /> {lobby.members.length+1}/{lobby.maxPlayers} players</div>
                </div>
            </div>
            <Button
                onClick={() => {
                    joinLobby(lobby.id);
                }}
            >
                Join
            </Button>
        </div>
    )
}