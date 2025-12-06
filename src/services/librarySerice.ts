import axios from "axios";
import type OwnedGameViewModel from "@/model/library.ts";
import {useAuth} from "@/context/AuthContext.tsx";


export async function getOwnedGamesByUserId(){
    const {token} = useAuth()

    const {data: ownedGames} = await axios.get<OwnedGameViewModel[]>(`/api/owned-games`,{
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    return ownedGames
}