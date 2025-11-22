import type {Game, UserFavorite} from "@/model/game.ts";
import axios from "axios";
import keycloak from "@/auth/keycloak.ts";

export async function getGames(){
    const {data: games} = await axios.get<Game[]>(`/games`)
    return games
}

export async function getFavoritesFromUser(){
    const {data: favorites} = await axios.get<UserFavorite[]>(`/games/favorites`, {
        headers:{
            Authorization: `Bearer ${keycloak.token}`
        }})
    return favorites;
}