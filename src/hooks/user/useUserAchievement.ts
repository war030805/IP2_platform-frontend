import {useQuery} from "@tanstack/react-query";
import type {userAchievement} from "@/model/userAchievement.ts";
import {getUserAchievements} from "@/services/userService.ts";

export function useUserAchievements(gameId: string | null){
    const {isLoading, isError, data: userAchievements} = useQuery<userAchievement[]>({
        queryKey:["UserAchievements", gameId],
        queryFn: () => getUserAchievements(gameId),
    });

    return {
        isLoading,
        isError,
        userAchievements: userAchievements,
    }
}