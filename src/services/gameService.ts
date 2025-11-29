import type {Game, UserFavorite} from "@/model/game.ts";
import axios from "axios";
import keycloak from "@/auth/keycloak.ts";
import type {UserAchievementDto} from "@/model/UserAchievementDto.ts";

export async function getGames(){
    const {data: games} = await axios.get<Game[]>(`/api/games`)
    return games
}

export async function getGame(gameId: string){
    const {data: game} = await axios.get<Game>(`/api/games/${gameId}`)
    return game
}

export async function getFavoritesFromUser(){
    const {data: favorites} = await axios.get<UserFavorite[]>(`/api/games/favorites`, {
        headers:{
            Authorization: `Bearer ${keycloak.token}`
        }})
    return favorites;
}

export async function postFavorite(gameId: string) {
    const { data } = await axios.post(
        `/api/games/${gameId}/favorites`,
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
        `/api/games/${gameId}/favorites`,
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        }
    );
    return data;
}


export async function getUserAchievements(gameId: string | null) {
    const {data} = await axios.get<UserAchievementDto[]>(
        `/api/games/${gameId}/userAchievements`,
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        }
    );
    return data;
}

export async function startGamePost(gameId: string | null) {
    const {data: url} = await axios.post<string>(
        `/api/owned-games/${gameId}/start`,
        {},
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        });
    return url;
}