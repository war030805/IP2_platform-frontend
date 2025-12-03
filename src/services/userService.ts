import axios from "axios";
import keycloak from "@/auth/keycloak.ts";
import type {ProfileVisibility, User} from "@/model/user.ts";

export async function getUserById(id: string){
    const {data: user} = await axios.get<User>(`/api/users/${id}`);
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
    const {data: addedUser} = await axios.post("/api/users", user);
    return addedUser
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