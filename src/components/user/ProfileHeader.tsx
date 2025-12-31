import {Button} from "@/components/ui/button.tsx";
import {Settings, UserPlus} from "lucide-react";
import {Progress} from "@/components/ui/progress.tsx";
import {useNavigate} from "react-router";
import {useUser} from "@/hooks/user/useUser.ts";
import {ProfilePicture} from "./ProfilePicture";
import {canViewSection} from "@/model/user.ts";
import {useAuth} from "@/hooks/auth/useAuth.ts";
import {useFriends, useIsFriendship} from "@/hooks/friends/useFriends.ts";
import {useFriendRequests, useSendFriendRequest} from "@/hooks/friends/useFriendRequests.ts";
import type {userAchievement} from "@/model/userAchievement.ts";
import {useLibrary} from "@/hooks/ownedGames/useLibrary.ts";

interface ProfileHeaderProps {
    userId: string
    userAchievements: userAchievement[]
}
export function ProfileHeader({userId: profileOwnerId, userAchievements}: ProfileHeaderProps) {
    const { userId: authUserId } = useAuth();
    const navigate = useNavigate();
    const { user, isLoading: isUserLoading } = useUser(profileOwnerId);
    const { isFriend, isLoading: isLoadingFriend } = useIsFriendship(profileOwnerId);
    const { friendRequests } = useFriendRequests();
    const sendRequest = useSendFriendRequest(()=> {});
    const { friends, isLoading, isError } = useFriends();

    const { ownedGames } = useLibrary();

    if (!authUserId || isLoading) return <p>Loading...</p>;

    if (isError) {
        return <p>Error</p>;
    }

    const isOwnProfile = authUserId === profileOwnerId;

    const completedAchievements = userAchievements.filter((achievement) => achievement.unlockedAt!=null).length;

    const requestPending = friendRequests?.some((r) => {
        const senderId = r.sender.id.id;
        const receiverId = r.receiver.id.id;

        const sentByMe = senderId === authUserId && receiverId === profileOwnerId;

        const receivedByMe = senderId === profileOwnerId && receiverId === authUserId;

        return sentByMe || receivedByMe;
    });

    const canViewProgress = canViewSection(
        isOwnProfile,
        isFriend,
        user?.profileVisibilitySettings?.progress
    );

    if (isUserLoading || !user || isLoadingFriend) return <p>Loading profile...</p>;

    const handleAddFriend = () => {
        if (!requestPending) {
            sendRequest.mutate(profileOwnerId);
        }
    };


    return (
        <div
            className="flex gap-4 w-[100%] bg-gradient-to-br from-slate-700 via-slate-800 to-slate-800 border-1 border-slate-700 rounded-xl p-6">
            <ProfilePicture userId={profileOwnerId} />
            <div className="flex flex-col w-[100%]">
                <div className="flex items-center justify-between">
                    <div className="font-bold">{user?.username} <span
                        className="text-gray-800">- {user?.displayName}</span></div>
                    {isOwnProfile && (
                        <Button
                            className="font-bold bg-transparent border-1 border-white hover:bg-transparent hover:scale-102 cursor-pointer"
                            onClick={() => navigate("/profile-edit")}
                        >
                            <Settings/>
                            Edit Profile
                        </Button>
                    )}

                    {!isOwnProfile && !isFriend && (
                        <Button
                            className={`font-bold flex items-center gap-1 ${
                                requestPending ? "bg-gray-500 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-500 text-white"
                            }`}
                            onClick={handleAddFriend}
                            disabled={sendRequest.isPending || requestPending}
                        >
                            <UserPlus className="w-4 h-4" />
                            {sendRequest.isPending ? "Sending..." : requestPending ? "Pending" : "Add Friend"}
                        </Button>
                    )}
                </div>
                <div className="mt-3">
                    <p className="text-sm text-zinc-900">{user?.bio}</p>
                </div>
                {canViewProgress && (
                    <>
                        <div className="flex mt-3 gap-4">
                            <div className="flex-1 bg-card p-3 rounded-md shadow-md">
                                <p className="text-sm text-gray-500">Total Points</p>
                                <p className="text-green-500">{user?.totalPoints}</p>
                            </div>

                            <div className="flex-1 bg-card p-3 rounded-md shadow-md">
                                <p className="text-sm text-gray-500">Achievements</p>
                                <p className="text-yellow-500">{`${completedAchievements}/${userAchievements.length}`}</p>
                            </div>

                            <div className="flex-1 bg-card p-3 rounded-md shadow-md">
                                <p className="text-sm text-gray-500">Games Owned</p>
                                <p className="text-blue-500">{ownedGames?.length}</p>
                            </div>

                            <div className="flex-1 bg-card p-3 rounded-md shadow-md">
                                <p className="text-sm text-gray-500">Friends</p>
                                <p className="text-purple-500">{friends.length}</p>
                            </div>
                        </div>

                        {/*TODO: later nog verwijderen als we er niks met doen*/}
                        <div className="mt-5 flex justify-between text-sm">
                            <p>Level Progress</p>
                            <p className="text-gray-400">50/100 XP</p>
                        </div>

                        <Progress value={50} className="mt-2"/>
                    </>
                )}
            </div>
        </div>
    );
}