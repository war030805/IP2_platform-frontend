import type {User, UserId} from "@/model/user.ts";

export interface Friendship {
    userA: User;
    userB: User;
    createdAt: Date;
}

export interface Friend {
    id: UserId;
    name: string;
    status: "online" | "offline" | "playing";
    currentGame?: string;
    level: number;
    avatar: string;
}