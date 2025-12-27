import type {Game, UserFavorite} from "@/model/game.ts";
import axios from "axios";
import type {achievement} from "@/model/achievement.ts";
import keycloak from "@/auth/keycloak.ts";

export async function getGames(){
    const {data: games} = await axios.get<Game[]>(`/api/games`)
    return games
}

export async function getGame(gameId: string){
    const {data: game} = await axios.get<Game>(`/api/games/${gameId}`)
    return game
}

export async function getFavoritesFromUser(){

    const {data: favorites} = await axios.get<UserFavorite[]>(`/api/users/favorites`, {
        headers:{
            Authorization: `Bearer ${keycloak.token}`
        }})
    return favorites;
}

export async function postFavorite(gameId: string) {
    const { data } = await axios.post(
        `/api/users/${gameId}/favorites`,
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
        `/api/users/${gameId}/favorites`,
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        }
    );
    return data;
}


export async function getAchievements(gameId: string | null) {
    const {data} = await axios.get<achievement[]>(
        `/api/games/${gameId}/achievements`,
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        }
    );
    return data;
}

export async function getAchievement(achievementId: string | null) {
    const {data} = await axios.get<achievement>(
        `/api/games/${achievementId}/achievement`,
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
        `/api/lobby/${gameId}/start`,
        {},
        {
            headers: {
                Authorization: `Bearer ${keycloak.token}`
            }
        });
    return url;
}