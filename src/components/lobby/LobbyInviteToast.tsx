import {Gamepad2, Users, X} from "lucide-react";
import {useEffect, useState} from "react";
import {useJoinLobby, useLeaveLobby} from "@/hooks/lobby/useLobby.ts";
import {IsAlreadyPartOfLobbiesDialog} from "@/components/lobby/dialog/IsAlreadyPartOfLobbiesDialog.tsx";
import {Error} from "@/components/shared/Error.tsx";
import {Loading} from "@/components/shared/Loading.tsx";

interface LobbyInviteToastProps {
    id: string;
    inviterName: string;
    gameName: string;
    lobbyId: string;
    onClose: (id: string) => void;
    durationMs?: number;
    offset?: number;
}

export function  LobbyInviteToast({
                                     id,
                                     inviterName,
                                     gameName,
                                     lobbyId,
                                     onClose,
                                     durationMs = 5000,
                                     offset = 0,
                                 }: LobbyInviteToastProps) {

    const [isOpen, setIsOpen] = useState(false)
    const {join: joinLobby, isError: isErrorJoinLobby, isPending, lobbiesIsPartOf, isPartOfALobby } = useJoinLobby()
    const {isError: isErrorLeave, isPending: isLoadingLeave, leaveLobbyMutate}= useLeaveLobby(false, () => {
        joinLobby(lobbyId)
    })

    useEffect(() => {
        const timeout = setTimeout(() => {
            onClose(id);
        }, durationMs);

        return () => clearTimeout(timeout);
    }, [durationMs, onClose, id]);



    const handleClick = () => {
        if (isPartOfALobby) {
            setIsOpen(true)
            return
        }
        joinLobby(lobbyId);
        onClose(id);
    };

    if (isErrorJoinLobby || isErrorLeave) {
        return <Error/>
    }

    if (isPending || isLoadingLeave) {
        return <Loading/>
    }
    // verticale offset voor stacking (elke toast iets lager)
    const top = 24 + offset * 80; // px, 24px = 1.5 * 16, 80px per extra toast

    return (
        <div
            className="
                fixed right-6 z-50
                max-w-sm
                bg-[var(--card)]/95
                border border-slate-700
                rounded-lg
                shadow-xl
                p-4
                flex gap-3
                cursor-pointer
                animate-[slide-in-right_0.25s_ease-out]
            "
            style={{top}}
            onClick={handleClick}
        >
            <div
                className="flex items-center justify-center w-12 h-12 rounded-md bg-gradient-to-br from-purple-600 to-blue-600">
                <Gamepad2 className="w-7 h-7 text-white"/>
            </div>

            <div className="flex-1">
                <p className="text-xs uppercase tracking-wide text-gray-400 flex items-center gap-1">
                    <Users className="w-3 h-3"/>
                    Lobby invite
                </p>
                <p className="text-sm font-semibold">
                    {inviterName} nodigt je uit
                </p>
                <p className="text-xs text-gray-400">
                    voor <span className="font-medium text-purple-300">{gameName}</span>
                </p>
            </div>

            <button
                className="self-start text-gray-500 hover:text-gray-300"
                onClick={(e) => {
                    e.stopPropagation();
                    onClose(id);
                }}
            >
                <X className="w-4 h-4"/>
            </button>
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