import {useQuery} from "@tanstack/react-query";
import {getAchievements} from "@/services/gameService.ts";
import type {achievement} from "@/model/achievement.ts";

export function useAchievements(gameId: string | null){
    const {isLoading, isError, data: achievements} = useQuery<achievement[]>({
        queryKey:["Achievement", gameId],
        queryFn: () => getAchievements(gameId),
    });

    return {
        isLoading,
        isError,
        achievements: achievements,
    }
}