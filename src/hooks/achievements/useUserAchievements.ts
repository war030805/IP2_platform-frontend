import {useQuery} from "@tanstack/react-query";
import {getUserAchievements} from "@/services/gameService.ts";
import type {userAchievement} from "@/model/userAchievement.ts";

export function useUserAchievements(gameId: string | null){
    const {isLoading, isError, data: userAchievements} = useQuery<userAchievement[]>({
        queryKey:["UserAchievements", gameId],
        queryFn: () => getUserAchievements(gameId),
    });

    return {
        isLoading,
        isError,
        userAchievements,
    }
}