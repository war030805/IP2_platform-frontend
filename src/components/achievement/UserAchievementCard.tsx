
import { Trophy } from "lucide-react";
import type {achievement} from "@/model/achievement.ts";
import type {userAchievement} from "@/model/userAchievement.ts";

interface CardProps {
    definition: achievement;
    progress?: userAchievement;
}

export function UserAchievementCard({ definition, progress }: CardProps) {
    const isUnlocked = !!progress?.unlockedAt;
    const currentProgress = progress?.currentProgress ?? 0;
    const percentage = Math.min((currentProgress / definition.maxProgress) * 100, 100);

    console.log("def", definition);
    console.log("progress", progress);

    return (
        <div className={`p-4 border rounded-lg flex flex-col gap-3 transition-all ${
            isUnlocked ? "bg-slate-800/50 border-yellow-500/50" : "bg-slate-900/20 border-slate-700 opacity-60 grayscale"
        }`}>
            <div className="flex items-start justify-between">
                <div className="flex gap-3">
                    <div className={`p-2 rounded-md ${isUnlocked ? "bg-yellow-500/20 text-yellow-500" : "bg-slate-700 text-slate-500"}`}>
                        <Trophy size={20} />
                    </div>
                    <div>
                        <h3 className="font-bold text-sm">{definition.name}</h3>
                        <p className="text-xs text-gray-400">{definition.description}</p>
                    </div>
                </div>
                <span className="text-xs font-mono text-gray-500">{definition.points} pts</span>
            </div>

            {/* Show progress bar if not unlocked and maxProgress > 1 */}
            {!isUnlocked && definition.maxProgress > 1 && (
                <div className="mt-2">
                    <div className="flex justify-between text-[10px] mb-1 text-gray-400">
                        <span>Progress</span>
                        <span>{currentProgress} / {definition.maxProgress}</span>
                    </div>
                    <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                        <div
                            className="bg-blue-500 h-full transition-all duration-500"
                            style={{ width: `${percentage}%` }}
                        />
                    </div>
                </div>
            )}

            {isUnlocked && (
                <p className="text-[10px] text-yellow-600 font-semibold">
                    Unlocked on {new Date(progress.unlockedAt!).toLocaleDateString()}
                </p>
            )}
        </div>
    );
}