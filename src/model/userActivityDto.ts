export interface UserActivityDto{
    userId: string
    timestamp: string
}

export default function createUserActivity(userId: string): UserActivityDto{
    return{
        userId,
        timestamp: new Date().toISOString()
    }
}