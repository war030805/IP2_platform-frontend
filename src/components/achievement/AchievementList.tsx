import type {UserAchievementDto} from "@/model/UserAchievementDto.ts";
import {CheckCircle, Circle} from "lucide-react";

interface AchievementListProps {
    achievements: UserAchievementDto[];
}

export function AchievementList({ achievements }: AchievementListProps) {
    if (!achievements || achievements.length === 0) {
        return (
            <div className="mt-10">
                <h1 className="text-2xl font-bold">Achievements</h1>
                <p className="text-gray-500 mt-3 text-sm">
                    You don't have any achievements for this game yet.
                </p>
            </div>
        );
    }

    return (
        <div className="mt-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Achievements</h1>
                    <p className="text-gray-500 mt-3 text-sm">
                        Track your progress and see what’s left to unlock.
                    </p>
                </div>
            </div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement) => {
                    const percentage =
                        achievement.maxProgress === 0
                            ? 0
                            : Math.min(
                                100,
                                (achievement.currentProgress / achievement.maxProgress) * 100
                            );
                    const isCompleted = percentage >= 100;

                    return (
                        <div
                            key={achievement.name}
                            className="p-5 bg-[var(--card)] border-1 border-slate-700 rounded-lg flex flex-col gap-3"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h2 className="text-lg font-semibold">
                                            {achievement.name}
                                        </h2>
                                        {isCompleted && (
                                            <span className="text-xs px-2 py-[2px] rounded-full bg-green-500/10 text-green-400 border border-green-500/40">
                                                Completed
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-sm text-gray-400 mt-1">
                                        {achievement.description}
                                    </p>
                                </div>
                                <div className="flex flex-col items-end text-right">
                                    <p className="text-xs text-gray-400">Points</p>
                                    <p className="text-base font-bold text-yellow-400">
                                        {achievement.points}
                                    </p>
                                </div>
                            </div>

                            {/* Progress bar */}
                            <div className="mt-2">
                                <div className="flex justify-between text-xs text-gray-400 mb-1">
                                    <span>
                                        {achievement.currentProgress} / {achievement.maxProgress}
                                    </span>
                                    <span>{percentage.toFixed(0)}%</span>
                                </div>
                                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all"
                                        style={{ width: `${percentage}%` }}
                                    />
                                </div>
                            </div>

                            {/* Status */}
                            <div className="mt-2 flex items-center justify-between text-xs">
                                <div className="flex items-center gap-2 text-gray-400">
                                    {isCompleted ? (
                                        <>
                                            <CheckCircle
                                                size={16}
                                                className="text-green-400"
                                            />
                                            <span className="text-green-300">
                                                Achievement completed
                                            </span>
                                        </>
                                    ) : (
                                        <>
                                            <Circle
                                                size={16}
                                                className="text-purple-400"
                                            />
                                            <span>
                                                In progress – keep playing to unlock this.
                                            </span>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}