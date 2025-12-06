import axios from "axios";
import type OwnedGameViewModel from "@/model/library.ts";
import keycloak from "@/auth/keycloak.ts";


export async function getOwnedGamesByUserId(){
    const {data: ownedGames} = await axios.get<OwnedGameViewModel[]>(`/api/owned-games`,{
        headers: {
            Authorization: `Bearer ${keycloak.token}`
        }
    })
    return ownedGames
}