import type {Game} from "@/model/game.ts";
import axios from "axios";

export async function getGames(){
    const {data: games} = await axios.get<Game[]>(`/games`)
    return games
}