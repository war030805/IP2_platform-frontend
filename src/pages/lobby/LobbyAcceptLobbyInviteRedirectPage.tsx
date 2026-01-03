import {useParams} from "react-router";
import {useJoinLobby, useLobbyGetLobby} from "@/hooks/lobby/useLobby.ts";
import {useEffect, useRef} from "react";
import {useAuth} from "@/hooks/auth/useAuth.ts";
import {Error} from "@/components/shared/Error.tsx";
import {IsAlreadyPartOfLobbiesDialog} from "@/components/lobby/dialog/IsAlreadyPartOfLobbiesDialog.tsx";
import {Loading} from "@/components/shared/Loading.tsx";
import {DoesNotOwnGameDialog} from "@/components/lobby/dialog/DoesNotOwnGameDialog.tsx";

export function LobbyAcceptLobbyInviteRedirectPage() {
    const {isAuthenticated, redirectUnauthenticated} = useAuth()
    const {lobbyId} = useParams();

    const {isError: isErrorLobby, lobby} = useLobbyGetLobby(lobbyId ? lobbyId : "");

    const {
        isError: isErrorJoinLobby,
        isPending,
        lobbiesIsPartOf,
        isJoinLobbyLoading,
        setIsOpenPartOfLobby,
        isOpenIsPartOfLobby,
        leaveLobby,
        isPartOfALobby,
        joinMutate,
        isOpenDoesNotOwnGame,
        setIsOpenDoesNotOwnGame,
    } = useJoinLobby(lobby)


    const hasJoinedRef = useRef(false);


    useEffect(() => {
        if (!lobbyId) return;
        if (hasJoinedRef.current) return;   // al een keer gedaan
        if (isPartOfALobby) {
            setIsOpenPartOfLobby(true);
            return;
        }

        hasJoinedRef.current = true;
        joinMutate(lobbyId ?? "");
    }, [lobbyId, isPartOfALobby, setIsOpenPartOfLobby, joinMutate]);

    if (isErrorJoinLobby || isErrorLobby) {
        return <Error name={"Could not join lobby"}/>;
    }

    if (isPending || isJoinLobbyLoading) {
        return <Loading/>;
    }

    if (!isAuthenticated) redirectUnauthenticated()

    return (
        <>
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
        </>
    )
}