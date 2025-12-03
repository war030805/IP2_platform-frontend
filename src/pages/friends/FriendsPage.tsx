import {Button} from "@/components/ui/button.tsx";
import { UserPlus } from "lucide-react";
import {OnlineFriends} from "@/components/friends/OnlineFriends.tsx";
import {OfflineFriends} from "@/components/friends/OfflineFriends.tsx";
import type {Friend} from "@/model/friend.ts";
import {useFriends} from "@/hooks/friends/useFriends.ts";
import {useState} from "react";
import {AddFriendModal} from "@/components/friends/AddFriendModal.tsx";

export interface FriendRequest {
    friend: Friend;
    mutualFriends: number;
}

// const friendRequests: FriendRequest[] = [
//     {
//         friend: {
//             id: "req1",
//             name: "EpicGamer99",
//             status:"offline",
//             level: 15,
//             avatar: "EG",
//         },
//         mutualFriends: 3,
//     },
//     {
//         friend: {
//             id: "req2",
//             name: "StarChaser",
//             status:"online",
//             level: 27,
//             avatar: "SC",
//         },
//         mutualFriends: 5,
//     },
// ];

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

            {/*<FriendRequests requests={friendRequests}/>*/}

            <OnlineFriends friends={onlineFriends}/>

            <OfflineFriends friends={offlineFriends}/>

            <AddFriendModal open={open} onClose={() => setOpen(false)} />
        </div>
    );
}