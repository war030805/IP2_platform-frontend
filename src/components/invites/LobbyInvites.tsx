import {LobbyInviteToast} from "@/components/lobby/LobbyInviteToast.tsx";
import {useGetLobbyInvitesInLast10Seconds, useSetLobbySeen} from "@/hooks/lobby/useLobbyInvite.ts";

export function LobbyInvites() {
    const {isError, isLoading, lobbyInvites}= useGetLobbyInvitesInLast10Seconds();

    const {setLobbySeen} = useSetLobbySeen()

    if (isError) return <div>error</div>;

    if (isLoading) return <div>loading...</div>;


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