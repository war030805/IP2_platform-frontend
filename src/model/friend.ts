import type {User, UserId, UserStatus} from "@/model/user.ts";

export interface Friendship {
    friendshipId: FriendshipId
    userA: User;
    userB: User;
    createdAt: Date;
}

export interface FriendshipId{
    id: string;
}

export interface Friend {
    id: UserId;
    friendShipId: FriendshipId;
    name: string;
    status: UserStatus;
    lastSeen: string;
    currentGame?: string;
    level: number;
    avatar: string;
}

export interface FriendRequest {
    id: FriendRequestId,
    sender: User;
    receiver: User;
    createdAt: Date;
    mutualFriends:number;
}

export interface FriendRequestId{
    id: string;
}

export const getStatusColor = (status: string) => {
    switch (status) {
        case "ONLINE":
            return "bg-green-500";
        case "PLAYING":
            return "bg-blue-500";
        case "OFFLINE":
            return "bg-slate-500";
        default:
            return "bg-slate-500";
    }
};