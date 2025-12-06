import axios from "axios";
import type {User} from "@/model/user.ts";
import {useAuth} from "@/context/AuthContext.tsx";


export async function getUserById(id: string){
    const {data: user} = await axios.get<User>(`/api/users/${id}`);
    return user
}

export async function postUser(user: User){
    const {data: addedUser} = await axios.post("/api/users", user);
    return addedUser
}

export async function putUser(user: User){
    const {token} = useAuth()


    const {data: updatedUser} = await axios.post(`/api/users`, user,{
        headers:{
            Authorization: `Bearer ${token}`
        }
    })

    return updatedUser
}