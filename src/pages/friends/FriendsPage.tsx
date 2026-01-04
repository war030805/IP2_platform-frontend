import {Button} from "@/components/ui/button.tsx";
import {UserPlus} from "lucide-react";
import {OnlineFriends} from "@/components/friends/OnlineFriends.tsx";
import {OfflineFriends} from "@/components/friends/OfflineFriends.tsx";
import {useFriends} from "@/hooks/friends/useFriends.ts";
import {useState} from "react";
import {AddFriendModal} from "@/components/friends/modal/AddFriendModal.tsx";
import {FriendRequests} from "@/components/friends/FriendRequests.tsx";
import {useAuth} from "@/hooks/auth/useAuth.ts";
import {Loading} from "@/components/shared/Loading.tsx";
import {Error} from "@/components/shared/Error.tsx";
import {LoadingOverlay} from "@/components/shared/LoadingOverlay.tsx";
import {useProfileStatistics} from "@/hooks/statistics/useStatistics.ts";
import {ComparisonOverlay} from "@/components/friends/statistics/ComparisonOverlay.tsx";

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

            { showComparison && <ComparisonOverlay setShowComparison={setShowComparison} yourStatistics={yourStatistics} friendStatistics={friendStatistics} selectedFriendName={selectedFriendName} /> }

        </div>
    );
}