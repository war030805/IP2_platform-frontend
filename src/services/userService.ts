import axios from "axios";
import type {User} from "@/context/UserContext.tsx";

export async function getUserById(id: string){
    const {data: user} = await axios.get<User>(`/users/${id}`);
    return user
}