import {LibraryBig, Medal, Star, Trophy, Zap} from "lucide-react";
import {AchievementCard} from "@/components/user/AchievementCard.tsx";
import { ProfileHeader } from "@/components/user/ProfileHeader.tsx";
import {useParams} from "react-router";
import {useUser} from "@/hooks/user/useUser.ts";
import {PrivateNotice} from "@/components/user/PrivateNotice.tsx";
import {useIsFriendship} from "@/hooks/friends/useFriends.ts";
import {canViewSection} from "@/model/user.ts";
import {useAuth} from "@/hooks/auth/useAuth.ts";

export function ProfilePage(){
    const { id } = useParams<{ id: string }>();
    const safeId = id ?? "";

    const { user, isLoading: userLoading } = useUser(safeId);
    const {userId} = useAuth()

    const isOwnProfile = safeId === userId;

    const { isFriend = false, isLoading: friendLoading } = useIsFriendship(safeId);

    if (!id || userLoading || friendLoading || !user) return <p>Loading...</p>;

    const canViewAchievements = canViewSection(
        isOwnProfile,
        isFriend,
        user?.profileVisibilitySettings?.achievements
    );

    return (
        <div className="flex flex-col w-[100%]">
            <ProfileHeader userId={id}/>
            {canViewAchievements && (
                <>
                    <div className="mt-8 flex gap-3 font-bold">
                        <Trophy className="text-yellow-500" />
                        Achievements
                    </div>

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <AchievementCard icon={Trophy} title="First Blood" description="Win your first match" coins={100} progressMax={100} progressDone={100}/>
                        <AchievementCard icon={Zap} title="Speed Demon" description="Complete a race in under 2 minutes" coins={150} progressMax={100} progressDone={100}/>
                        <AchievementCard icon={Trophy} title="Master Explorer" description="Discover all locations" coins={100} progressMax={100} progressDone={45}/>
                        <AchievementCard icon={Star} title="Legendary" description="Reach level 50" coins={100} progressMax={50} progressDone={32}/>
                        <AchievementCard icon={Medal} title="Team Player" description="Win 50 team matches" coins={100} progressMax={50} progressDone={28}/>
                        <AchievementCard icon={LibraryBig} title="Collector" description="Own 10 games" coins={100} progressMax={10} progressDone={3}/>
                    </div>
                </>
            )}
            {!canViewAchievements  && (
                <PrivateNotice text="This user's achievements are private" />
            )}
        </div>
    )
}