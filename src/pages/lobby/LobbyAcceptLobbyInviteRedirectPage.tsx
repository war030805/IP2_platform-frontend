import {useParams} from "react-router";
import {useJoinLobby, useLeaveLobby} from "@/hooks/lobby/useLobby.ts";
import {useEffect, useRef, useState} from "react";
import {useAuth} from "@/hooks/auth/useAuth.ts";
import {Error} from "@/components/shared/Error.tsx";
import {IsAlreadyPartOfLobbiesDialog} from "@/components/lobby/dialog/IsAlreadyPartOfLobbiesDialog.tsx";

export function LobbyAcceptLobbyInviteRedirectPage() {
    const {isAuthenticated, redirectUnauthenticated} = useAuth()
    const {lobbyId} = useParams();

    const {join: joinLobby, isError:isErrorJoinLobby, lobbiesIsPartOf, isPartOfALobby } = useJoinLobby()

    const [isOpen, setIsOpen] = useState(false)

    const hasJoinedRef = useRef(false);

    const {isError: isErrorLeave, leaveLobbyMutate}= useLeaveLobby(false, () => {
        hasJoinedRef.current = true;
        joinLobby(lobbyId?? "")
    })



    useEffect(() => {
        if (!lobbyId) return;
        if (hasJoinedRef.current) return;   // al een keer gedaan
        if (isPartOfALobby) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setIsOpen(true);
            return;
        }

        hasJoinedRef.current = true;
        joinLobby(lobbyId);
    }, [lobbyId, joinLobby, isPartOfALobby]);

    if (isErrorJoinLobby || isErrorLeave) {
        return <Error name={"Could not join lobby"}/>;
    }

    if(!isAuthenticated) redirectUnauthenticated()

    return (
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
    )
}