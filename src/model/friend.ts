import type {User, UserId} from "@/model/user.ts";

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
    status: "online" | "offline" | "playing";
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