import {useParams} from "react-router";
import {useLobbyGetLobby} from "@/hooks/lobby/useLobby.ts";
import {Clock, Loader, Play, Users} from "lucide-react";
import {Button} from "@/components/ui/button.tsx";
import {useEffect, useRef} from "react";
import keycloak from "@/auth/keycloak.ts";
import {useStartGame} from "@/hooks/game/useStartGame.ts";
import {useGame} from "@/hooks/game/useGame.ts";
import {useUser} from "@/hooks/user/useUser.ts";
import {FriendsInviteList} from "@/components/lobby/FriendsInviteList.tsx";

export function LobbyPage() {
    const {lobbyId} = useParams();
    const {isError: isErrorLobby, lobby, isLoading:isLoadingLobby} = useLobbyGetLobby(lobbyId? lobbyId : "");

    const {isLoading: isLoadingGame, isError: isErrorGame, game} = useGame(lobby?.gameId? lobby.gameId : "");

    const {startGame, isError: isErrorStartGame, isPending}=useStartGame()

    const hasOpenedGameRef = useRef(false);

    useEffect(() => {
        if (!lobby) return;

        if (
            lobby.lobbyStatus === "PLAYING" &&
            !hasOpenedGameRef.current &&
            lobby.toGameUrl
        ) {
            hasOpenedGameRef.current = true;
            window.open(lobby.toGameUrl, "_blank");
        }
    }, [lobby]);

    if (isLoadingLobby || isLoadingGame) {
        return <Loader />;
    }

    if (isErrorLobby || isErrorStartGame || isErrorGame) {
        return <div>Error</div>;
    }

    if (!lobby) {
        return <div>error...</div>;
    }

    if (!game) {
        return <div>error...</div>;
    }



    const isHost = lobby.hostId === keycloak.tokenParsed?.sub;
    const hasMinPlayers = lobby.members.length+1 >= lobby.minPlayers;
    const canStartGame = isHost && hasMinPlayers && lobby.lobbyStatus === "AWAITING_PLAYERS";

    return (
        <div>
            <div className="relative mt-7 w-full h-[18em] rounded-md overflow-hidden bg-[var(--card)] border border-slate-800">
                <img
                    src={game.image}
                    alt="game banner"
                    className="absolute inset-0 w-full h-full object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-[var(--background)]/70" />
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="font-bold text-xl">
                                Lobby for game {game.name}
                            </p>
                            <p className="mt-2 text-sm text-gray-400">
                                Waiting room – invite friends and wait until the host starts the game.
                            </p>
                        </div>

                        <div className="flex flex-col items-end gap-2 text-sm">
                            <div className="flex items-center gap-2">
                                <Users size={16} />
                                <span>
                                    {lobby.members.length+1}/{lobby.maxPlayers} players
                                </span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-400">
                                <Clock size={14} />
                                <span>Status: {lobby.lobbyStatus}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-between items-center mt-6">
                        <div className="text-sm text-gray-400">
                            <p>Host: <span className="font-semibold">{lobby.hostId}</span></p>
                            <p>
                                Min players: {lobby.minPlayers} – Max players: {lobby.maxPlayers}
                            </p>
                        </div>

                        {isHost ? (
                            <div className="flex flex-col items-end gap-2">
                                <Button
                                    disabled={!canStartGame || isPending}
                                    className="bg-green-500"
                                    onClick={() => startGame(lobby.id)}
                                >
                                    <Play /> Start Game
                                </Button>
                                {!hasMinPlayers && (
                                    <p className="text-xs text-red-400">
                                        You need at least {lobby.minPlayers} players to start.
                                    </p>
                                )}
                            </div>
                        ) : (
                            <div className="text-sm text-gray-400 italic">
                                Waiting for the host to start the game…
                            </div>
                        )}
                    </div>
                </div>
            </div>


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
    );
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