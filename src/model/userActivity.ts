export interface UserActivity {
    userId: string
    timestamp: string
}

export default function createUserActivity(userId: string): UserActivity{
    return{
        userId,
        timestamp: new Date().toISOString()
    }
}