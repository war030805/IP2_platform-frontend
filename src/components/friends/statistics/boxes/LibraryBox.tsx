import {Library} from "lucide-react";
import {StatisticsBox} from "@/components/friends/statistics/StatisticsBox.tsx";
import type {ProfileStatistic} from "@/model/gameStatistics.ts";

interface LibraryBoxProps {
    yourStatistics: ProfileStatistic | undefined;
    friendStatistics: ProfileStatistic | undefined;
    friendName: string | undefined;
}

export function LibraryBox({yourStatistics, friendStatistics, friendName} : LibraryBoxProps) {
    return (
        <StatisticsBox>
            <div className="flex items-center gap-3">
                <div className="p-3 bg-purple-700/40 rounded-lg">
                    <Library  className="text-purple-400"/>
                </div>
                <div>
                    <h2 className="text-xl font-bold">Number of games</h2>
                </div>
            </div>
            <div className="flex flex-col gap-4 mt-4">
                <div className="flex items-center justify-between">
                    <p className="text-gray-500">Your Games</p>
                    <p className="text-xl font-bold text-blue-300">{yourStatistics?.totalGames}</p>
                </div>

                <span className="w-full h-[0.5px] bg-gray-600/60"/>

                <div className="flex items-center justify-between">
                    <p className="text-gray-500">{friendName}'s Games</p>
                    <p className="text-xl font-bold text-pink-300">{friendStatistics?.totalGames}</p>
                </div>



            </div>

        </StatisticsBox>
    )
}