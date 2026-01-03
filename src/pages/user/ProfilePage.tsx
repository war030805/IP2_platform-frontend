import {Trophy} from "lucide-react";
import {AchievementCard} from "@/components/user/AchievementCard.tsx";
import {ProfileHeader} from "@/components/user/ProfileHeader.tsx";
import {useParams} from "react-router";
import {useUser} from "@/hooks/user/useUser.ts";
import {PrivateNotice} from "@/components/user/PrivateNotice.tsx";
import {useIsFriendship} from "@/hooks/friends/useFriends.ts";
import {canViewSection} from "@/model/user.ts";
import {useAuth} from "@/hooks/auth/useAuth.ts";
import {useAllUserAchievements} from "@/hooks/user/useUserAchievement.ts";
import {Error} from "@/components/shared/Error.tsx";
import {Loading} from "@/components/shared/Loading.tsx";
import {useProfileStatistics} from "@/hooks/statistics/useStatistics.ts";
import {ProfileStatsWidget} from "@/components/user/ProfileStatisticWidget.tsx";

export function ProfilePage() {
    const {isAuthenticated,userId, redirectUnauthenticated} = useAuth();
    const {id} = useParams<{ id: string }>();
    const safeId = id ?? "";

    const {user, isLoading: userLoading} = useUser(safeId);

    const isOwnProfile = safeId === userId;

    const {isLoadingAllAchievements, isErrorAllAchievements, userAchievements} = useAllUserAchievements(safeId)
    const { profileStatistics, isLoading: isLoadingProfileStats, isError: isErrorProfileStats } = useProfileStatistics(safeId);

    const {isFriend = false, isLoading: friendLoading} = useIsFriendship(safeId);

    if(!isAuthenticated) redirectUnauthenticated();
    if (isErrorAllAchievements || isErrorProfileStats) return <Error name="Could not load achievements"/>
    if (!id || userLoading || friendLoading || !user || isLoadingAllAchievements || isLoadingProfileStats) return <Loading name="Loading profile..."/>;

    const canViewAchievements = canViewSection(
        isOwnProfile,
        isFriend,
        user?.profileVisibilitySettings?.achievements
    );

    const canViewStats = canViewSection(isOwnProfile, isFriend, user?.profileVisibilitySettings?.statistics);

    return (
        <div className="flex flex-col w-[100%]">
            <ProfileHeader userId={id} userAchievements={userAchievements ?? []}/>
            {canViewStats && profileStatistics && (
                <ProfileStatsWidget stats={profileStatistics} />
            )}
            {!canViewStats && (
                <div className="mt-8">
                    <PrivateNotice text="This user's statistics are private" />
                </div>
            )}
            {canViewAchievements && (
                <>
                    <div className="mt-8 flex gap-3 font-bold">
                        <Trophy className="text-yellow-500"/>
                        Achievements
                    </div>
                    {userAchievements?.filter(a => a.unlockedAt).length != 0 && (
                        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {userAchievements
                                ?.filter(a => a.unlockedAt)
                                .map((achievement) => (
                                    <AchievementCard
                                        key={achievement.id}
                                        userAchievement={achievement}
                                    />
                                ))
                            }
                        </div>
                    )}

                    {userAchievements?.length == 0 && (
                        <div>
                            {isOwnProfile
                                ? "You have no achievements yet."
                                : "This user has no achievements yet."}
                        </div>
                    )}
                </>
            )}
            {!canViewAchievements && (
                <PrivateNotice text="This user's achievements are private"/>
            )}
        </div>
    )
}