import {Gamepad2, Users, X} from "lucide-react";
import {useEffect, useRef} from "react";
import {useJoinLobby, useLobbyGetLobby} from "@/hooks/lobby/useLobby.ts";
import {IsAlreadyPartOfLobbiesDialog} from "@/components/lobby/dialog/IsAlreadyPartOfLobbiesDialog.tsx";
import {Error} from "@/components/shared/Error.tsx";
import {DoesNotOwnGameDialog} from "@/components/lobby/dialog/DoesNotOwnGameDialog.tsx";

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
                                     durationMs = 20000,
                                     offset = 0,
                                 }: LobbyInviteToastProps) {



    const {isError: isErrorLobby, lobby, isLoading:isLoadingLobby} = useLobbyGetLobby(lobbyId);

    const {
        isError: isErrorJoinLobby,
        lobbiesIsPartOf,
        isJoinLobbyLoading,
        joinLobby,
        setIsOpenPartOfLobby,
        isOpenIsPartOfLobby,
        leaveLobby,
        isOpenDoesNotOwnGame,
        setIsOpenDoesNotOwnGame,
    } = useJoinLobby(lobby)

    const timeout= useRef(0);

    useEffect(() => {
        const shouldRunTimer =
            !isLoadingLobby &&
            !isJoinLobbyLoading &&
            !isOpenDoesNotOwnGame &&
            !isOpenIsPartOfLobby;

        clearTimeout(timeout.current);

        if (!shouldRunTimer) return;

        timeout.current = window.setTimeout(() => {
            onClose(id);
        }, durationMs);

        return () => {
            clearTimeout(timeout.current);
        };
    }, [
        durationMs,
        id,
        onClose,
        isLoadingLobby,
        isJoinLobbyLoading,
        isOpenDoesNotOwnGame,
        isOpenIsPartOfLobby,
    ]);



    if (isErrorJoinLobby || isErrorLobby) {
        return <Error/>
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
            onClick={joinLobby}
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
                gameId={lobby?.gameId?? ""}
                open={isOpenDoesNotOwnGame}
                setOpen={setIsOpenDoesNotOwnGame}
            />
        </div>
    );
}