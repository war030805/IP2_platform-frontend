import {useParams} from "react-router";
import {useJoinLobby} from "@/hooks/lobby/useLobby.ts";
import {useEffect, useRef} from "react";

export function LobbyAcceptLobbyInviteRedirectPage() {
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
        return <div>Error joining lobby</div>;
    }

    return <div></div>
}