import {useParams} from "react-router";
import {useJoinLobby} from "@/hooks/lobby/useLobby.ts";
import {useEffect, useRef} from "react";
import {useAuth} from "@/hooks/auth/useAuth.ts";
import {Error} from "@/components/shared/Error.tsx";

export function LobbyAcceptLobbyInviteRedirectPage() {
    const {isAuthenticated, redirectUnauthenticated} = useAuth()
    const {lobbyId} = useParams();

    const {join: joinLobby, isError:isErrorJoinLobby } = useJoinLobby()

    const hasJoinedRef = useRef(false);

    useEffect(() => {
        if (!lobbyId) return;
        if (hasJoinedRef.current) return;   // al een keer gedaan

        hasJoinedRef.current = true;
        joinLobby(lobbyId);
    }, [lobbyId, joinLobby]);

    if (isErrorJoinLobby) {
        return <Error name={"Could not join lobby"}/>;
    }

    if(isAuthenticated) redirectUnauthenticated()

    return <div></div>
}