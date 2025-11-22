import {useQuery} from "@tanstack/react-query";
import type {Game} from "@/model/game.ts";
import {getGames} from "@/services/gameService.ts";

export function useGames(){
    const {isLoading, isError, data: games} = useQuery<Game[]>({
        queryKey:["games"],
        queryFn: () => getGames(),
    });

    return {
        isLoading,
        isError,
        games,
    }
}