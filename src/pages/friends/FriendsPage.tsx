import {Button} from "@/components/ui/button.tsx";
import { UserPlus } from "lucide-react";
import {FriendRequests} from "@/components/friends/FriendRequests.tsx";
import {OnlineFriends} from "@/components/friends/OnlineFriends.tsx";
import {OfflineFriends} from "@/components/friends/OfflineFriends.tsx";

export interface Friend {
    id: string;
    name: string;
    status: "online" | "offline" | "playing";
    currentGame?: string;
    level: number;
    avatar: string;
}

const friends: Friend[] = [
    {
        id: "1",
        name: "ShadowNinja",
        status: "playing",
        currentGame: "Cyber Legends",
        level: 24,
        avatar: "SN"
    },
    {
        id: "2",
        name: "DragonSlayer",
        status: "online",
        level: 31,
        avatar: "DS"
    },
    {
        id: "3",
        name: "PixelWarrior",
        status: "playing",
        currentGame: "Racing Thunder",
        level: 18,
        avatar: "PW"
    },
    {
        id: "4",
        name: "MysticMage",
        status: "offline",
        level: 42,
        avatar: "MM"
    },
    {
        id: "5",
        name: "CyberKnight",
        status: "online",
        level: 28,
        avatar: "CK"
    },
    {
        id: "6",
        name: "StormBreaker",
        status: "playing",
        currentGame: "Fantasy Quest",
        level: 35,
        avatar: "SB"
    },
    {
        id: "7",
        name: "NeonSamurai",
        status: "offline",
        level: 22,
        avatar: "NS"
    },
    {
        id: "8",
        name: "PhoenixRider",
        status: "online",
        level: 40,
        avatar: "PR"
    }
];

export interface FriendRequest {
    friend: Friend;
    mutualFriends: number;
}

const friendRequests: FriendRequest[] = [
    {
        friend: {
            id: "req1",
            name: "EpicGamer99",
            status:"offline",
            level: 15,
            avatar: "EG",
        },
        mutualFriends: 3,
    },
    {
        friend: {
            id: "req2",
            name: "StarChaser",
            status:"online",
            level: 27,
            avatar: "SC",
        },
        mutualFriends: 5,
    },
];

export function FriendsPage(){
    const onlineFriends = friends.filter(f => f.status === "online" || f.status === "playing");

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">
                        Friends
                    </h1>
                    <p className="text-slate-400">{onlineFriends.length} of {friends.length} friends online</p>
                </div>
                <Button>
                    <UserPlus className="w-4 h-4 mr-2" />
                    Add Friend
                </Button>
            </div>

            <FriendRequests requests={friendRequests}/>

            <OnlineFriends friends={onlineFriends}/>

            <OfflineFriends friends={friends}/>
        </div>
    );
}