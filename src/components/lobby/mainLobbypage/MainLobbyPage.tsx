import {Loader} from "lucide-react";
import type {Game} from "@/model/game.ts";
import keycloak from "@/auth/keycloak.ts";
import {FriendsInviteList} from "@/components/lobby/FriendsInviteList.tsx";
import {useUser} from "@/hooks/user/useUser.ts";
import type {Lobby} from "@/model/lobby.ts";
import {GameBannerLobbyPage} from "@/components/lobby/mainLobbypage/GameBannerLobbyPage.tsx";

interface MainLobbyPageProps {
    lobby: Lobby
    game: Game,
    startGame: (id: string) => void,
    leaveLobby: (id: string) => void,
    isPendingStartGame: boolean,
    isPendingLeaveLobby: boolean,
    setLobbyPrivacy: (id: string, setPrivate: boolean) => void,
    isPendingSetPrivacy: boolean,
}

export function MainLobbyPage({lobby, game, startGame, isPendingStartGame, leaveLobby, isPendingLeaveLobby,
                                  setLobbyPrivacy, isPendingSetPrivacy}: MainLobbyPageProps) {

    const isHost = lobby.hostId === keycloak.tokenParsed?.sub;
    const hasMinPlayers = lobby.members.length+1 >= lobby.minPlayers;
    const canStartGame = isHost && hasMinPlayers && lobby.lobbyStatus === "AWAITING_PLAYERS";

    return (
        <div className="flex-1 min-w-0">

            <GameBannerLobbyPage
                lobby={lobby}
                game={game}
                startGame={startGame}
                leaveLobby={leaveLobby}
                isPendingStartGame={isPendingLeaveLobby}
                isPendingLeaveLobby={isPendingStartGame}
                isHost={isHost}
                canStartGame={canStartGame}
                hasMinPlayers={hasMinPlayers}
                setLobbyPrivacy={setLobbyPrivacy}
                isPendingSetPrivacy={isPendingSetPrivacy}
            />

            <div className="mt-10">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-xl font-bold">Players in this lobby</h2>
                        <p className="text-gray-500 mt-1">
                            {lobby.members.length}/{lobby.maxPlayers-1} players joined
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                    {lobby.members.map((memberId) => (
                        <MemberCard memberId={memberId} key={memberId} />
                    ))}

                    {lobby.members.length === 0 && (
                        <p className="text-sm text-gray-500 col-span-3">
                            No players in this lobby yet.
                        </p>
                    )}
                </div>
            </div>
            <FriendsInviteList
                lobbyId={lobby.id}
                lobbyMemberIds={[lobby.hostId, ...lobby.members]}
            />
        </div>
    )
}

function MemberCard({memberId}: {memberId: string}) {
    const {isError, isLoading, user} = useUser(memberId)

    if (!user) {
        return <div>error...</div>;
    }
    if (isError) {
        return <div>error...</div>;
    }
    if (isLoading) {
        return <Loader />;
    }
    return (
        <div
            className="flex items-center gap-3 p-4 bg-[var(--card)] border border-slate-700 rounded-sm"
        >
            <div className="w-8 h-8 rounded-full border border-slate-600 flex items-center justify-center text-xs">
                {user.displayName.substring(0, 2).toUpperCase()}
            </div>
            <div className="flex flex-col">
                <span className="text-sm font-semibold">{user?.displayName}</span>
            </div>
        </div>
    )
}