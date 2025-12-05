import {useQuery} from "@tanstack/react-query";
import {getUserAchievements} from "@/services/gameService.ts";
import type {UserAchievement} from "@/model/userAchievement.ts";

export function useUserAchievements(gameId: string | null){
    const {isLoading, isError, data: userAchievements} = useQuery<UserAchievement[]>({
        queryKey:["UserAchievements", gameId],
        queryFn: () => getUserAchievements(gameId),
    });

    return {
        isLoading,
        isError,
        userAchievements,
    }
}