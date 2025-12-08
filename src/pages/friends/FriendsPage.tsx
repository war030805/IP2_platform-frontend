import {Button} from "@/components/ui/button.tsx";
import { UserPlus } from "lucide-react";
import {OnlineFriends} from "@/components/friends/OnlineFriends.tsx";
import {OfflineFriends} from "@/components/friends/OfflineFriends.tsx";
import {useFriends} from "@/hooks/friends/useFriends.ts";
import {useState} from "react";
import {AddFriendModal} from "@/components/friends/modal/AddFriendModal.tsx";
import {FriendRequests} from "@/components/friends/FriendRequests.tsx";

export function FriendsPage(){
    const { friends, isLoading, isError } = useFriends();
    const [open, setOpen] = useState(false);

    if (isLoading) return <p>Loading friends...</p>;
    if (isError) return <p>Failed to load friends</p>;

    const onlineFriends = friends.filter(
        f => f.status === "online" || f.status === "playing"
    );
    const offlineFriends = friends.filter(
        f => f.status === "offline"
    );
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

            <OnlineFriends friends={onlineFriends}/>

            <OfflineFriends friends={offlineFriends}/>

            <AddFriendModal open={open} onClose={() => setOpen(false)} />
        </div>
    );
}