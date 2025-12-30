import type {Lobby} from "@/model/lobby.ts";
import type {Game} from "@/model/game.ts";
import {Button} from "@/components/ui/button.tsx";
import {Clock, Globe, Lock, LogOut, Play, Plus, Users} from "lucide-react";
import {useUser} from "@/hooks/user/useUser.ts";
import {Error} from "@/components/shared/Error.tsx";
import {useAddBot} from "@/hooks/lobby/useLobby.ts";

interface GameBanerLobbyPageProps {
    lobby: Lobby
    game: Game,
    startGame: (id: string) => void,
    leaveLobby: (id: string) => void,
    isPendingStartGame: boolean,
    isPendingLeaveLobby: boolean,
    isHost: boolean,
    canStartGame: boolean,
    hasMinPlayers: boolean,
    setLobbyPrivacy: (id: string, setPrivate: boolean) => void,
    isPendingSetPrivacy: boolean,
    botCount: number
}

export function GameBannerLobbyPage({
                                       lobby, game, startGame, isPendingStartGame, leaveLobby, isPendingLeaveLobby,
                                       isHost, canStartGame, hasMinPlayers, setLobbyPrivacy, isPendingSetPrivacy, botCount
                                   }: GameBanerLobbyPageProps) {
    const {user: host, isError} = useUser(lobby.hostId);
    const { addBotMutate, isPending: isPendingAddBot } = useAddBot();

    const currentTotalSlots = lobby.members.length + 1 + botCount;
    const isFull = currentTotalSlots >= lobby.maxPlayers;

    if (isError) {
        return <Error name={"There went something wrong"}/>
    }

    return (
        <div
            className="relative mt-7 w-full h-[18em] rounded-md overflow-hidden bg-[var(--card)] border border-slate-800">
            <img
                src={game.image}
                alt="game banner"
                className="absolute inset-0 w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-[var(--background)]/70"/>
            <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                    <div className="flex flex-col gap-3">
                        <Button
                            variant="outline"
                            className="w-fit"
                            disabled={isPendingStartGame || isPendingLeaveLobby}
                            onClick={() => leaveLobby(lobby.id)}
                        >
                            <LogOut className="mr-2"/> Leave
                        </Button>

                        {isHost && (
                            <Button
                                variant="outline"
                                className="w-fit"
                                disabled={isPendingStartGame || isPendingLeaveLobby || isPendingSetPrivacy}
                                onClick={() => setLobbyPrivacy(lobby.id, !lobby.privateLobby)}
                            >
                                {lobby.privateLobby ? (
                                    <>
                                        <Globe className="mr-2"/> Make public
                                    </>
                                ) : (
                                    <>
                                        <Lock className="mr-2"/> Make private
                                    </>
                                )}
                            </Button>
                        )}

                        <div>
                            <p className="font-bold text-xl">
                                Lobby for game {game.name}
                            </p>
                            <p className="mt-2 text-sm text-gray-400">
                                Waiting room – invite friends and wait until the host starts the game.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 text-sm">

                        <div className="flex items-center gap-2">
                            {lobby.privateLobby ? (
                                <span
                                    className="inline-flex items-center gap-2 text-xs px-2 py-1 rounded-md border border-slate-700 bg-slate-900/60">
                                    <Lock size={14}/>Private (invite only)
                                </span>
                            ) : (
                                <span
                                    className="inline-flex items-center gap-2 text-xs px-2 py-1 rounded-md border border-slate-700 bg-slate-900/60">
                                    <Globe size={14}/>Public
                                </span>
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            <Users size={16}/>
                            <span>
                                {currentTotalSlots}/{lobby.maxPlayers} players
                            </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-400">
                            <Clock size={14}/>
                            <span>Status: {lobby.lobbyStatus}</span>
                        </div>
                    </div>
                </div>

                <div className="flex justify-between items-end mt-6">
                    <div className="text-sm text-gray-400">
                        <p>Host: <span className="font-semibold text-white">{host ? host.displayName : lobby.hostId}</span></p>
                        <p>Min players: {lobby.minPlayers} – Max players: {lobby.maxPlayers}</p>
                    </div>

                    {isHost ? (
                        <div className="flex flex-col items-end gap-2">
                            <div className="flex gap-2">
                                <Button
                                    variant="secondary"
                                    disabled={isFull || isPendingAddBot || isPendingStartGame}
                                    onClick={() => addBotMutate(lobby.id)}
                                >
                                    <Plus className="mr-2" size={18}/> Add Bot
                                </Button>

                                <Button
                                    disabled={!canStartGame || isPendingStartGame}
                                    className="bg-green-500 hover:bg-green-600 text-white"
                                    onClick={() => startGame(lobby.id)}
                                >
                                    <Play className="mr-2" size={18}/> Start Game
                                </Button>
                            </div>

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
    )
}