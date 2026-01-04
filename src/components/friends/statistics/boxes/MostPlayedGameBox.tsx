import {StatisticsBox} from "@/components/friends/statistics/StatisticsBox.tsx";
import {Gamepad2} from "lucide-react";
import type {ProfileStatistic} from "@/model/gameStatistics.ts";
import {useGame} from "@/hooks/game/useGame.ts";

interface MostPlayedGameBoxProps {
    yourStatistics: ProfileStatistic | undefined;
    friendStatistics: ProfileStatistic | undefined;
    friendName: string | undefined;
}

export function MostPlayedGameBox({yourStatistics, friendStatistics, friendName} : MostPlayedGameBoxProps){
    const {game: yourGame} = useGame(yourStatistics?.mostPlayedGameId ?? "");
    const {game: friendGame} = useGame(friendStatistics?.mostPlayedGameId ?? "");

    return (
        <StatisticsBox>
            <div className="flex items-center gap-3">
                <div className="p-3 bg-green-700/40 rounded-lg">
                    <Gamepad2 className="text-green-400"/>
                </div>
                <div>
                    <h2 className="text-xl font-bold">Most Played Game</h2>
                </div>
            </div>
            <div className="mt-4 flex gap-6">
                <div className="flex-1">
                    <p className="text-gray-400">Yours</p>
                    { yourStatistics?.mostPlayedGameId ? (
                        <div className="mt-2 p-3 bg-slate-800/60 w-full rounded-lg">
                            <p className="font-bold">{yourGame?.name}</p>
                            <p className="text-sm text-gray-500">
                                {yourGame?.description}
                            </p>
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500">No games have been played enough!</p>
                    )

                    }

                </div>
                <div className="flex-1">
                    <p className="text-gray-400">{friendName}'s</p>
                    { yourStatistics?.mostPlayedGameId ? (
                        <div className="mt-2 p-3 bg-slate-800/60 w-full rounded-lg">
                            <p className="font-bold">{friendGame?.name}</p>
                            <p className="text-sm text-gray-500">
                                {friendGame?.description}
                            </p>
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500">No games have been played enough!</p>
                    )

                    }
                </div>
            </div>
        </StatisticsBox>
    )
}