export interface User {
    id: UserId
    username: string
    displayName: string
    email: string
    bio: string
    statistics?: ProfileVisibility;
    achievements?: ProfileVisibility;
    progress?: ProfileVisibility;
}

export interface UserId {
    id: string
}

export type ProfileVisibility = "PRIVATE" | "FRIENDS" | "PUBLIC";