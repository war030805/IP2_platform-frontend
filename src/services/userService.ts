import axios from "axios";
import type {User} from "@/model/user.ts";
import keycloak from "@/auth/keycloak.ts";

export async function getUserById(id: string){
    const {data: user} = await axios.get<User>(`/api/users/${id}`);
    return user
}

export async function postUser(user: User){
    const {data: addedUser} = await axios.post("/api/users", user);
    return addedUser
}

export async function putUser(user: User){
    const {data: updatedUser} = await axios.post(`/api/users`, user,{
        headers:{
            Authorization: `Bearer ${keycloak.token}`
        }
    })

    return updatedUser
}