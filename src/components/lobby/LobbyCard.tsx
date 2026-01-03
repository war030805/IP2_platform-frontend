import {User, Users} from "lucide-react";
import {Button} from "@/components/ui/button.tsx";
import {useGame} from "@/hooks/game/useGame.ts";
import {useUser} from "@/hooks/user/useUser.ts";
import {useJoinLobby, useLeaveLobby} from "@/hooks/lobby/useLobby.ts";
import type {Lobby} from "@/model/lobby.ts";
import {useState} from "react";
import {IsAlreadyPartOfLobbiesDialog} from "@/components/lobby/dialog/IsAlreadyPartOfLobbiesDialog.tsx";
import {Error} from "@/components/shared/Error.tsx";
import {Loading} from "@/components/shared/Loading.tsx";

export interface LobbyProps {
    lobby: Lobby
}

export function LobbyCard({ lobby }: LobbyProps) {
    const {isLoading: isLoadingGame, isError: isErrorGame, game} = useGame(lobby.gameId);
    const {isLoading: isLoadingUser, isError: isErrorUser, user} = useUser(lobby.hostId);
    const {join, isError:isErrorJoinLobby, isPending, lobbiesIsPartOf, isPartOfLobbyIsLoading } = useJoinLobby()
    const [isOpen, setIsOpen] = useState(false)

    function joinLobby(lobbyId: string) {
        if (lobbiesIsPartOf?.length!==0) {
            setIsOpen(true);
            return;
        }
        join(lobbyId)
    }

    const {isError: isErrorLeave, isPending: isLoadingLeave, leaveLobbyMutate}= useLeaveLobby(false, () => {
        join(lobby.id)
    })

    const isLoading = isLoadingGame || isLoadingUser || isPending || isLoadingLeave;
    const isError = isErrorGame || isErrorUser || isErrorJoinLobby || isErrorLeave
    const currentTotal = lobby.members.length + 1 + (lobby.botCount || 0);
    const isFull = currentTotal >= lobby.maxPlayers;



    if (isError) {
        return <Error name={"error"} />
    }
    if (isLoading || isPartOfLobbyIsLoading) {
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
                    joinLobby(lobby.id);
                }}
                variant={isFull ? "ghost" : "default"}
            >
                {isFull ? "Full" : "Join"}
            </Button>
            <IsAlreadyPartOfLobbiesDialog
                leaveLobbies={() => {
                    setIsOpen(false);
                    lobbiesIsPartOf?.forEach((lobby) => {
                        leaveLobbyMutate(lobby.id);
                    })
                }}
                onCancel={() => setIsOpen(false)}
                setOpen={setIsOpen}
                open={isOpen}
            />
        </div>

    )
}