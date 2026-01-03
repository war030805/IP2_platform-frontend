import {Clock} from "lucide-react";
import {Progress} from "@/components/ui/progress.tsx";
import {StatisticsBox} from "@/components/friends/statistics/StatisticsBox.tsx";
import type {ProfileStatistic} from "@/model/gameStatistics.ts";

interface TimePlayedBoxProps {
    yourStatistics: ProfileStatistic | undefined;
    friendStatistics: ProfileStatistic | undefined;
    friendName: string | undefined;
}

export function TimePlayedBox({yourStatistics, friendStatistics, friendName} : TimePlayedBoxProps) {
    const yourPlayTime = yourStatistics?.totalPlaytime ?? 0
    const friendPlayTime = friendStatistics?.totalPlaytime ?? 0

    const totalPlayTime = yourPlayTime + friendPlayTime;

    return (
        <StatisticsBox>
            <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-700/40 rounded-lg">
                    <Clock className="text-blue-400" />
                </div>
                <div>
                    <h2 className="text-xl font-bold">Time Played</h2>
                </div>
            </div>
            <div className="flex flex-col gap-4 mt-4">
                <div>
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">You</p>
                        <p className="text-sm font-bold text-blue-400/75">{yourPlayTime} hours</p>
                    </div>
                    <Progress value={(yourPlayTime/totalPlayTime) * 100} className="h-4 mt-1 w-full [&>div]:bg-blue-400 bg-blue-400/20"/>
                </div>

                <div>
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">{friendName}</p>
                        <p className="text-sm font-bold text-purple-400/75">{friendPlayTime} hours</p>
                    </div>
                    <Progress value={(friendPlayTime/totalPlayTime) * 100} className="h-4 mt-1 w-full [&>div]:bg-purple-400 bg-purple-400/20"/>
                </div>

            </div>
        </StatisticsBox>
    )
}