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

export async function postFavorite(gameId: string) {
    const { data } = await axios.post(
        `/games/${gameId}/favorites`,
        {},   // lege body
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        }
    );
    return data;
}

export async function deleteFavorite(gameId: string) {
    const { data } = await axios.delete(
        `/games/${gameId}/favorites`,
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        }
    );
    return data;
}