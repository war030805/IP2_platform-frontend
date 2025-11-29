import {useQuery} from "@tanstack/react-query";
import {getUserAchievements} from "@/services/gameService.ts";
import type {UserAchievementDto} from "@/model/UserAchievementDto.ts";

export function useUserAchievements(gameId: string | null){
    const {isLoading, isError, data: userAchievements} = useQuery<UserAchievementDto[]>({
        queryKey:["UserAchievements", gameId],
        queryFn: () => getUserAchievements(gameId),
    });

    return {
        isLoading,
        isError,
        userAchievements,
    }
}