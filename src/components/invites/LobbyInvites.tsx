import {LobbyInviteToast} from "@/components/lobby/LobbyInviteToast.tsx";
import {useGetLobbyInvitesInLast10Seconds, useSetLobbySeen} from "@/hooks/lobby/useLobbyInvite.ts";

export function LobbyInvites() {
    const {lobbyInvites}= useGetLobbyInvitesInLast10Seconds();

    const {setLobbySeen} = useSetLobbySeen()

    return (
        <>
            {lobbyInvites?.map((invite, index) => (
                <LobbyInviteToast
                    key={invite.id}
                    id={invite.id}
                    inviterName={invite.inviterName}
                    gameName={invite.gameName}
                    lobbyId={invite.lobbyId}
                    offset={index}
                    durationMs={5000}
                    onClose={setLobbySeen}
                />
            ))}
        </>
    )
}