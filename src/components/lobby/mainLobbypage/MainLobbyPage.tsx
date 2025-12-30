import {Loader, X} from "lucide-react";
import type {Game} from "@/model/game.ts";
import keycloak from "@/auth/keycloak.ts";
import {FriendsInviteList} from "@/components/lobby/FriendsInviteList.tsx";
import {useUser} from "@/hooks/user/useUser.ts";
import type {Lobby} from "@/model/lobby.ts";
import {GameBannerLobbyPage} from "@/components/lobby/mainLobbypage/GameBannerLobbyPage.tsx";
import {ProfilePicture} from "@/components/user/ProfilePicture.tsx";
import {useRemoveBot} from "@/hooks/lobby/useLobby.ts";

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
    const { addBotMutate: removeBotMutate, isPending: isPendingRemoveBot } = useRemoveBot();

    const totalCurrentPlayers = lobby.members.length + 1 + (lobby.botCount || 0);
    const isHost = lobby.hostId === keycloak.tokenParsed?.sub;
    const hasMinPlayers = totalCurrentPlayers >= lobby.minPlayers;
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
                botCount={lobby.botCount || 0}
            />

            <div className="mt-10">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-xl font-bold">Players in this lobby</h2>
                        <p className="text-gray-500 mt-1">
                            {totalCurrentPlayers}/{lobby.maxPlayers} slots filled
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                    {lobby.members.map((memberId) => (
                        <MemberCard memberId={memberId} key={memberId} />
                    ))}

                    {Array.from({ length: lobby.botCount || 0 }).map((_, i) => (
                        <div key={`bot-${i}`} className="relative flex items-center justify-between p-4 bg-slate-800/20 border border-dashed border-slate-700 rounded-sm group">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
                                    <span className="text-xs font-bold text-slate-400">AI</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm font-medium text-slate-300">Bot {i + 1}</span>
                                    <span className="text-[10px] text-slate-500 uppercase tracking-wider">Computer</span>
                                </div>
                            </div>

                            {isHost && (
                                <button
                                    disabled={isPendingRemoveBot}
                                    onClick={() => removeBotMutate(lobby.id)}
                                    className="p-1 hover:bg-red-500/20 rounded-full transition-colors text-slate-500 hover:text-red-500 disabled:opacity-50"
                                    title="Remove bot"
                                >
                                    <X size={18} />
                                </button>
                            )}
                        </div>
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

function MemberCard({ memberId }: { memberId: string }) {
    const { isError, isLoading, user } = useUser(memberId);

    if (isError) return <div>Error...</div>;
    if (isLoading || !user) return <Loader />;

    return (
        <div className="flex items-center gap-3 p-4 bg-[var(--card)] border border-slate-700 rounded-sm">
            <ProfilePicture userId={memberId} />

            <div className="flex flex-col">
                <span className="text-sm font-semibold">{user.displayName}</span>
            </div>
        </div>
    );
}