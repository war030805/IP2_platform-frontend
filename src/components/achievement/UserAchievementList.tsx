import type {userAchievement} from "@/model/userAchievement.ts";
import type {achievement} from "@/model/achievement.ts";
import {UserAchievementCard} from "@/components/achievement/UserAchievementCard.tsx";

interface AchievementListProps {
    achievements: achievement[];
    userAchievement: userAchievement[];
}

export function UserAchievementList({ achievements, userAchievement }: AchievementListProps) {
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
                {userAchievement.map((progress) => {
                    const def = achievements.find(p => p.id === progress.id);

                    return (
                        <UserAchievementCard
                            key={def?.id}
                            definition={def}
                            progress={progress}
                        />
                    );
                })}
            </div>
        </div>
    );
}

