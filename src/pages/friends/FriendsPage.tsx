import {Button} from "@/components/ui/button.tsx";
import {UserPlus, X} from "lucide-react";
import {OnlineFriends} from "@/components/friends/OnlineFriends.tsx";
import {OfflineFriends} from "@/components/friends/OfflineFriends.tsx";
import {useFriends} from "@/hooks/friends/useFriends.ts";
import {useState} from "react";
import {AddFriendModal} from "@/components/friends/modal/AddFriendModal.tsx";
import {FriendRequests} from "@/components/friends/FriendRequests.tsx";
import {useAuth} from "@/hooks/auth/useAuth.ts";
import {Loading} from "@/components/shared/Loading.tsx";
import {Error} from "@/components/shared/Error.tsx";
import {MostPlayedGameBox} from "@/components/friends/statistics/boxes/MostPlayedGameBox.tsx";
import {TimePlayedBox} from "@/components/friends/statistics/boxes/TimePlayedBox.tsx";
import {LibraryBox} from "@/components/friends/statistics/boxes/LibraryBox.tsx";
import {LoadingOverlay} from "@/components/shared/LoadingOverlay.tsx";
import {useProfileStatistics} from "@/hooks/statistics/useStatistics.ts";

export function FriendsPage(){
    const {isAuthenticated, redirectUnauthenticated} = useAuth();
    const { friends, isLoading, isError } = useFriends();
    const [open, setOpen] = useState(false);

    const [showComparison, setShowComparison] = useState(false);
    const [selectedFriendCompare, setSelectedFriendCompare] = useState("");
    const [selectedFriendName, setSelectedFriendName] = useState("");

    const {userId} = useAuth();

    const { profileStatistics: yourStatistics, isLoading: yourLoading, isError: yourError } = useProfileStatistics(userId ?? "");
    const { profileStatistics: friendStatistics, isLoading: friendLoading, isError: friendError } = useProfileStatistics(selectedFriendCompare ?? "");

    if(!isAuthenticated) redirectUnauthenticated();

    if (isLoading) return <Loading name={"Loading..."}/>;
    if (isError) return <Error name={"Failed to load friends"}/>;

    const onlineFriends = friends.filter(
        f => f.status === "ONLINE"
    );
    const offlineFriends = friends.filter(
        f => f.status === "OFFLINE"
    );

    if(!userId && !selectedFriendCompare){
        if(yourLoading || friendLoading){
            return <LoadingOverlay title={"Loading profile statistics"}/>
        }

        if(yourError || friendError){
            return <Error/>
        }

    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">
                        Friends
                    </h1>
                    <p className="text-slate-400">{onlineFriends.length} of {friends.length} friends online</p>
                </div>
                <Button onClick={() => setOpen(true)}>
                    <UserPlus className="w-4 h-4 mr-2" />
                    Add Friend
                </Button>
            </div>

            <FriendRequests/>

            {(friends.length === 0) ? (
                <div className="flex flex-col items-center justify-center py-10 text-center text-gray-400">
                    <p className="text-lg font-medium">No friends at the moment!</p>
                    <p className="text-sm mt-1">Check back later for requests or add some friends!</p>
                </div>
            ) : (
                <div className="space-y-6">
                    <OnlineFriends setShowComparison={setShowComparison} setSelectedFriendCompare={setSelectedFriendCompare} setSelectedFriendName={setSelectedFriendName} friends={onlineFriends} />
                    <OfflineFriends setShowComparison={setShowComparison} setSelectedFriendCompare={setSelectedFriendCompare} setSelectedFriendName={setSelectedFriendName} friends={offlineFriends} />
                </div>
            )}

            <AddFriendModal open={open} onClose={() => setOpen(false)} />

            { showComparison && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute flex items-center justify-center inset-0 bg-black/60 backdrop-blur-sm">
                        <div className="w-[75%] border-1 border-purple-700 rounded-xl shadow-lg shadow-purple-700/70">
                            <div className="flex items-center justify-between p-6 border-b-1 border-purple-700 bg-gradient-to-r from-purple-700/40 to-slate-900/90 rounded-t-xl ">
                                <div>
                                    <h1 className="text-2xl font-bold">
                                        Stats Comparison
                                    </h1>
                                </div>
                                <div>
                                    <X
                                        onClick={() => setShowComparison(false)}
                                        className="cursor-pointer hover:scale-120 transition duration-500"
                                    />
                                </div>
                            </div>
                            <div className="p-6 flex flex-col gap-6 items-start justify-start bg-slate-900/40 rounded-b-xl">
                                <MostPlayedGameBox friendName={selectedFriendName} yourStatistics={yourStatistics} friendStatistics={friendStatistics}/>
                                <div className="flex w-full gap-4">
                                    <TimePlayedBox yourStatistics={yourStatistics} friendStatistics={friendStatistics} friendName={selectedFriendName} />
                                    <LibraryBox yourStatistics={yourStatistics} friendStatistics={friendStatistics} friendName={selectedFriendName}/>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            )

            }
        </div>
    );
}