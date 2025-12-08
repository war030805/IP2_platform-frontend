import {Button} from "@/components/ui/button.tsx";
import {Settings} from "lucide-react";
import {Progress} from "@/components/ui/progress.tsx";
import {useNavigate} from "react-router";
import {useUser} from "@/hooks/user/useUser.ts";
import { ProfilePicture } from "./ProfilePicture";
import {canViewSection} from "@/model/user.ts";

import {useAuth} from "@/hooks/auth/useAuth.ts";


export function ProfileHeader(){
    const {userId} = useAuth()
export function ProfileHeader({ userId }: { userId: string }){
    const loggedInUserId = keycloak.tokenParsed?.sub;
    const { user, isLoading } = useUser(userId);
    const navigate = useNavigate();

    const { user, isLoading } = useUser(userId ?? "");
    const navigate = useNavigate()
    const isOwnProfile = loggedInUserId === userId;
    const canViewProgress = canViewSection(isOwnProfile, user?.profileVisibilitySettings?.progress);

    if (isLoading || !user) {
        return <p>Loading profile...</p>;
    }

    return (
        <div className="flex gap-4 w-[100%] bg-gradient-to-br from-slate-700 via-slate-800 to-slate-800 border-1 border-slate-700 rounded-xl p-6">
            <ProfilePicture/>
            <div className="flex flex-col w-[100%]">
                <div className="flex items-center justify-between">
                    <div className="font-bold">{user?.username} <span className="text-gray-800">- {user?.displayName.toLowerCase()}</span></div>
                    {isOwnProfile && (
                        <Button
                            className="font-bold bg-transparent border-1 border-white hover:bg-transparent hover:scale-102 cursor-pointer"
                            onClick={() => navigate("/profile-edit")}
                        >
                            <Settings />
                            Edit Profile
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
                                <p className="text-green-500">2.450</p>
                            </div>

                            <div className="flex-1 bg-card p-3 rounded-md shadow-md">
                                <p className="text-sm text-gray-500">Achievements</p>
                                <p className="text-yellow-500">2/6</p>
                            </div>

                            <div className="flex-1 bg-card p-3 rounded-md shadow-md">
                                <p className="text-sm text-gray-500">Games Owned</p>
                                <p className="text-blue-500">3</p>
                            </div>

                            <div className="flex-1 bg-card p-3 rounded-md shadow-md">
                                <p className="text-sm text-gray-500">Friends</p>
                                <p className="text-purple-500">12</p>
                            </div>
                        </div>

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