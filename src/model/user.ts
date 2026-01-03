export interface User {
    id: UserId
    username: string
    displayName: string
    email: string
    bio: string
    level: number
    totalPoints: number
    status: UserStatus
    lastSeen: string;
    profileVisibilitySettings?: {
        statistics: ProfileVisibility;
        achievements: ProfileVisibility;
        progress: ProfileVisibility;
    },
    notificationPreference?: "NONE"| "EMAIL"|"PLATFORM",
}

export type UserStatus = "ONLINE" | "OFFLINE";


export interface UserId {
    id: string
}

export type ProfileVisibility = "PRIVATE" | "FRIENDS_ONLY" | "PUBLIC";

export interface Notification {
    notificationId: string,
    message: string,
    sentAt: string,
    type: "FRIEND" | "ACHIEVEMENT" | "GAME" | "SYSTEM"
    isRead: boolean;
}

export function canViewSection(
    isOwnProfile: boolean,
    isFriend: boolean,
    visibility?: "PRIVATE" | "FRIENDS_ONLY" | "PUBLIC"
) {
    if (isOwnProfile) return true;

    if (visibility === "PUBLIC") return true;

    return visibility === "FRIENDS_ONLY" && isFriend;
}