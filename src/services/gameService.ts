import type {Game, UserFavorite} from "@/model/game.ts";
import axios from "axios";
import type {userAchievement} from "@/model/userAchievement.ts";
import {useAuth} from "@/context/AuthContext.tsx";

export async function getGames(){
    const {data: games} = await axios.get<Game[]>(`/api/games`)
    return games
}

export async function getGame(gameId: string){
    const {data: game} = await axios.get<Game>(`/api/games/${gameId}`)
    return game
}

export async function getFavoritesFromUser(){
    const {token} = useAuth()

    const {data: favorites} = await axios.get<UserFavorite[]>(`/api/users/favorites`, {
        headers:{
            Authorization: `Bearer ${token}`
        }})
    return favorites;
}

export async function postFavorite(gameId: string) {
    const {token} = useAuth()

    const { data } = await axios.post(
        `/api/users/${gameId}/favorites`,
        {},   // lege body
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
    return data;
}

export async function deleteFavorite(gameId: string) {
    const {token} = useAuth()

    const { data } = await axios.delete(
        `/api/users/${gameId}/favorites`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
    return data;
}


export async function getUserAchievements(gameId: string | null) {
    const {token} = useAuth()

    const {data} = await axios.get<userAchievement[]>(
        `/api/games/${gameId}/userAchievements`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
    return data;
}

export async function startGamePost(gameId: string | null) {
    const {token} = useAuth()

    const {data: url} = await axios.post<string>(
        `/api/owned-games/${gameId}/start`,
        {},
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
    return url;
}