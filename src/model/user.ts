export interface User {
    id: UserId
    username: string
    displayName: string
    email: string
    bio: string
}

export interface UserId {
    id: string
}