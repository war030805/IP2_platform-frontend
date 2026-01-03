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

export async function getOwnedGamesByUserIdAndGameId(gameId: string) {
    const {data: ownedGames} = await axios.get<OwnedGameViewModel>(`/api/owned-games/${gameId}`,{
        headers: {
            Authorization: `Bearer ${keycloak.token}`
        }
    })
    return ownedGames
}