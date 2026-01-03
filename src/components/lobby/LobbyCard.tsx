import {User, Users} from "lucide-react";
import {Button} from "@/components/ui/button.tsx";
import {useGame} from "@/hooks/game/useGame.ts";
import {useUser} from "@/hooks/user/useUser.ts";
import {useJoinLobby} from "@/hooks/lobby/useLobby.ts";
import type {Lobby} from "@/model/lobby.ts";
import {IsAlreadyPartOfLobbiesDialog} from "@/components/lobby/dialog/IsAlreadyPartOfLobbiesDialog.tsx";
import {Error} from "@/components/shared/Error.tsx";
import {Loading} from "@/components/shared/Loading.tsx";
import {DoesNotOwnGameDialog} from "@/components/lobby/dialog/DoesNotOwnGameDialog.tsx";

export interface LobbyProps {
    lobby: Lobby
}

export function LobbyCard({ lobby }: LobbyProps) {
    const {isLoading: isLoadingGame, isError: isErrorGame, game} = useGame(lobby.gameId);
    const {isLoading: isLoadingUser, isError: isErrorUser, user} = useUser(lobby.hostId);

    const {
        isError: isErrorJoinLobby,
        isPending,
        lobbiesIsPartOf,
        isJoinLobbyLoading,
        joinLobby,
        setIsOpenPartOfLobby,
        isOpenIsPartOfLobby,
        leaveLobby,
        isOpenDoesNotOwnGame,
        setIsOpenDoesNotOwnGame,
    } = useJoinLobby(lobby)

    const isLoading = isLoadingGame || isLoadingUser || isPending;
    const isError = isErrorGame || isErrorUser || isErrorJoinLobby
    const currentTotal = lobby.members.length + 1 + (lobby.botCount || 0);
    const isFull = currentTotal >= lobby.maxPlayers;



    if (isError) {
        return <Error name={"error"} />
    }
    if (isLoading || isJoinLobbyLoading) {
        return <Loading name={"loading"} />;
    }

    return (
        <div className="flex items-center justify-between p-5 bg-[var(--card)] border-1 border-slate-700 rounded-lg">
            <div className="flex flex-col">
                <h2 className="text-lg">{game?.name}</h2>
                <div className="flex gap-5 text-sm text-gray-500  ">
                    <div className="flex gap-1 items-center"><User size={16}/> Host: {user?.displayName}</div>
                    <div className="flex gap-1 items-center"><Users size={16} /> {currentTotal}/{lobby.maxPlayers} players</div>
                </div>
            </div>
            <Button
                disabled={isFull || isPending}
                onClick={() => {
                    joinLobby();
                }}
                variant={isFull ? "ghost" : "default"}
            >
                {isFull ? "Full" : "Join"}
            </Button>
            <IsAlreadyPartOfLobbiesDialog
                leaveLobbies={() => {
                    setIsOpenPartOfLobby(false);
                    lobbiesIsPartOf?.forEach((lobby) => {
                        leaveLobby(lobby.id);
                    })
                }}
                onCancel={() => setIsOpenPartOfLobby(false)}
                setOpen={setIsOpenPartOfLobby}
                open={isOpenIsPartOfLobby}
            />
            <DoesNotOwnGameDialog
                gameId={game?.gameId?? ""}
                open={isOpenDoesNotOwnGame}
                setOpen={setIsOpenDoesNotOwnGame}
            />
        </div>

    )
}