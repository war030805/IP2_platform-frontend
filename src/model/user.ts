export interface User {
    id: UserId
    username: string
    displayName: string
    email: string
    bio: string
    level: number,
    status: UserStatus
    lastSeen: string;
    profileVisibilitySettings?: {
        statistics: ProfileVisibility;
        achievements: ProfileVisibility;
        progress: ProfileVisibility;
    }
}

export type UserStatus = "ONLINE" | "OFFLINE";


export interface UserId {
    id: string
}

export type ProfileVisibility = "PRIVATE" | "PUBLIC";

export function canViewSection(
    isOwnProfile: boolean,
    visibility?: "PRIVATE" | "FRIENDS" | "PUBLIC"
) {
    if (isOwnProfile) return true;
    return visibility === "PUBLIC";
}