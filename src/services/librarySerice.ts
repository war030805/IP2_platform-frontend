import axios from "axios";
import keycloak from "@/auth/keycloak.ts";
import type OwnedGameViewModel from "@/model/library.ts";


export async function getOwnedGamesByUserId(){
    const {data: ownedGames} = await axios.get<OwnedGameViewModel[]>(`/api/owned-games`,{
        headers: {
            Authorization: `Bearer ${keycloak.token}`
        }
    })
    return ownedGames
}