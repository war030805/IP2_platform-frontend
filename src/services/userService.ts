import axios from "axios";
import keycloak from "@/auth/keycloak.ts";
import type {User, UserStatus, ProfileVisibility, Notification} from "@/model/user.ts";
import type {userAchievement} from "@/model/userAchievement.ts";

export async function getUserById(id: string){
    const {data: user} = await axios.get<User>(`/api/users/${id}`,{
        headers:{
            Authorization: `Bearer ${keycloak.token}`
        }
    });
    return user
}

export async function getAllUsers(){
    const {data: user} = await axios.get<User[]>(`/api/users`,{
        headers:{
            Authorization: `Bearer ${keycloak.token}`
        }
    });
    return user
}

export async function postUser(user: User){
    const {data: addedUser} = await axios.post("/api/users",
        user,
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        }
        );
    return addedUser
}

export async function updateUserStatus(status: UserStatus) {
    try {
        const response = await fetch(`/api/users/${status}`, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        });

        if (!response.ok) {
            throw new Error("Failed to update user status");
        }

        return true;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export async function putUser(user: User){
    const {data: updatedUser} = await axios.put(`/api/users`, user,{
        headers:{
            Authorization: `Bearer ${keycloak.token}`
        }
    })

    return updatedUser
}

export async function patchProfileVisibility(userId: string, visibility: {
    statistics: ProfileVisibility;
    achievements: ProfileVisibility;
    progress: ProfileVisibility;
}) {
    const {data: updatedUser} = await axios.patch(`/api/users/${userId}/visibility`, visibility, {
        headers:{
            Authorization: `Bearer ${keycloak.token}`
        }
    })
    return updatedUser
}

export async function getUserAchievements(gameId: string | null) {
    const {data} = await axios.get<userAchievement[]>(
        `/api/users/${gameId}/userAchievements`,
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        }
    );
    return data;
}

export async function getAllUserAchievements(askedId: string | null) {
    const {data} = await axios.get<userAchievement[]>(
        `/api/users/${askedId}/allUserAchievements`,
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        }
    );
    return data;
}

export async function getNotifications(){
    const { data } = await axios.get<Notification[]>('/api/users/notifications', {
        headers: {
            Authorization: `Bearer ${keycloak.token}`
        }
    });

    return data;
}

export async function readAllNotifications(){
    await axios.put("/api/users/notifications/readAll", null, {
        headers: {
            Authorization: `Bearer ${keycloak.token}`,
        },
    });
}

export async function deleteAllNotifications(): Promise<void> {
    await axios.delete("/api/users/notifications/deleteAll",{
        headers: {
            Authorization: `Bearer ${keycloak.token}`
        }
    });
}