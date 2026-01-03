import {Lock, Users} from "lucide-react";
import {Button} from "@/components/ui/button";
import type {Lobby} from "@/model/lobby.ts";
import type {Game} from "@/model/game.ts";
import {useJoinLobby, useLeaveLobby} from "@/hooks/lobby/useLobby.ts";
import {useState} from "react";
import {Error} from "@/components/shared/Error.tsx";
import {IsAlreadyPartOfLobbiesDialog} from "@/components/lobby/dialog/IsAlreadyPartOfLobbiesDialog.tsx";
import {useNavigate} from "react-router";
import {Loading} from "@/components/shared/Loading.tsx";
import {useGetLobbyInvitesOfLobby} from "@/hooks/lobby/useLobbyInvite.ts";
import {useGetOwnedGame} from "@/hooks/ownedGames/useLibrary.ts";

interface IsNotPartOfLobbyProps {
    lobby: Lobby;
    game: Game;
}

export function IsNotPartOfLobby({
                                     lobby,
                                     game
                                 }: IsNotPartOfLobbyProps) {

    const navigate = useNavigate();
    const {join, isError: isErrorJoinLobby, isPending, lobbiesIsPartOf, isPartOfALobby, isPartOfLobbyIsLoading } = useJoinLobby()

    const {hasGame, isLoadingOwnedGame} = useGetOwnedGame(game.gameId)
    const {hasLobbyInvites, isError, isLoading} = useGetLobbyInvitesOfLobby(lobby.id)
    const [isOpen, setIsOpen] = useState(false)

    function joinLobby() {
        if (isPartOfALobby) {
            setIsOpen(true);
            return;
        }
        join(lobby.id)
    }

    const {isError: isErrorLeave, isPending: isLoadingLeave, leaveLobbyMutate}= useLeaveLobby(false, () => {
        join(lobby.id)
    })

    if (isErrorLeave || isErrorJoinLobby || isError) {
        return <Error/>
    }

    if (isLoadingLeave || isPartOfLobbyIsLoading || isLoading || isLoadingOwnedGame) {
        return <Loading/>
    }
    const isPrivate = lobby.privateLobby
    const statusLabel = isPrivate ? "Private lobby" : "Public lobby";
    const StatusIcon = isPrivate ? Lock : Users;
    const statusColor = isPrivate ? "text-amber-300" : "text-emerald-300";

    let message=  isPrivate? "This lobby is private." : "This lobby is public."

    const isPublic=!isPrivate

    if (hasLobbyInvites && isPrivate) {
        message= message + " But you have an invite to the lobby "
    } else if (isPrivate) {
        message= message+ " you have no invite to the lobby. So you cant join the lobby."
    }

    if (!hasGame) {
        message= "you dont have the game you have to but it first"
    }

    const canJoin= (isPublic || hasLobbyInvites) && hasGame

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
                className="relative bg-[#0b1220] text-white p-8 rounded-xl shadow-2xl border border-gray-700 w-[90%] max-w-lg animate-fadeIn">
                <div className="flex flex-col items-center gap-4">
                    <div className={`flex items-center gap-2 ${statusColor}`}>
                        <StatusIcon className="w-8 h-8"/>
                        <span className="text-sm uppercase tracking-wide">{statusLabel}</span>
                    </div>
                    <p className="text-gray-300 text-center">
                        {message}
                    </p>

                    <div className="flex flex-wrap justify-center gap-3 mt-4">
                        {canJoin && (
                            <Button
                                onClick={joinLobby}
                                disabled={isPending}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-emerald-400 bg-emerald-600/80 hover:bg-emerald-600 transition text-sm font-medium"
                            >
                                <Users className="w-4 h-4"/>
                                {isPending ? "Joining..." : "Join lobby"}
                            </Button>
                        )}

                        <Button
                            variant="outline"
                            onClick={() => {
                                if (hasGame) {
                                    navigate(`/game-detail?id=${game.gameId}`)
                                } else {
                                    navigate(`/store/${game.gameId}`)
                                }
                            }}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-indigo-400 bg-indigo-600/10 hover:bg-indigo-600/20 transition text-sm font-medium"
                        >
                            Go to game page
                        </Button>
                    </div>
                </div>
            </div>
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
    );
}