import {Coins, Trophy} from "lucide-react";
import {Progress} from "@/components/ui/progress.tsx";
import { cn } from "@/lib/utils.ts"
import type {userAchievement} from "@/model/userAchievement.ts";
import {useAchievement} from "@/hooks/achievements/useAchievements.ts";
import {Loading} from "@/components/shared/Loading.tsx";


interface AchievementCardProps{
    userAchievement: userAchievement
}

export function AchievementCard({userAchievement}: AchievementCardProps) {
    const {isLoading, isError, achievement} = useAchievement(userAchievement.id)

    if (isError) {
        return <div>Error</div>
    }

    if (isLoading) {
        return (<Loading name={"loading"} />)
    }
    const progressMax= achievement?.maxProgress?? 0;
    const progressDone= userAchievement.currentProgress;

    const completed = achievement?.maxProgress == userAchievement.currentProgress

    return(
        <div className={cn(
            "flex gap-3 p-3  rounded-lg border-1 border-gray-700",
            completed ? "bg-gray-800" : "bg-gray-900"
        )}>
            <div className={cn(
                "flex items-center justify-center size-[2.5em] bg-yellow-900 grow-0 shrink-0 rounded-md",
                completed ? "bg-yellow-900" : "bg-gray-800"
            )}>
                <Trophy className={cn(
                    completed ? "text-yellow-500" : "text-gray-700"
                )}/>
            </div>
            <div className="flex flex-col w-[100%]">
                <p className={cn(
                    completed ? "text-white" : "text-gray-500"
                )}>{achievement?.name}</p>
                <p className={cn(
                    "text-sm",
                    completed ? "text-gray-400" : "text-gray-600"
                )}>{achievement?.description}</p>
                { (completed) &&
                    <div className="mt-3 flex gap-2 items-center text-xs text-yellow-400 bg-yellow-900 px-2 py-1 w-fit rounded-md border-1 border-yellow-400">
                        <Coins size={16}/>
                        <p>+{achievement?.points}</p>
                    </div>
                }
                { (!completed) &&
                    <div>
                        <div className="flex justify-between mt-2">
                            <p className="text-xs text-gray-700">{progressDone}/{progressMax}</p>
                            <p className="text-xs text-gray-700">{Math.round((progressDone / progressMax)*100)}%</p>
                        </div>
                        <Progress value={Math.round((progressDone / progressMax)*100)} className="mt-1 h-[4px] " />
                    </div>
                }

            </div>
        </div>
    )
}