import axios from "axios";

export interface User{
    id: UserId
    username: string
    displayName: string
    email: string
    bio: string
}

export interface UserId{
    id: string
}

export async function getUserById(id: string){
    const {data: user} = await axios.get<User>(`/users/${id}`);
    return user
}

export async function postUser(user: User){
    const {data: addedUser} = await axios.post("/users", user);
    return addedUser
}