import {useQuery} from "@tanstack/react-query";
import type {userAchievement} from "@/model/userAchievement.ts";
import {getAllUserAchievements, getUserAchievements} from "@/services/userService.ts";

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

export function useAllUserAchievements(askedId: string | null) {
    const {isLoading, isError, data: achievements} = useQuery<userAchievement[]>({
        queryKey:["UserAchievements", askedId],
        queryFn: () => getAllUserAchievements(askedId),
    });

    return {
        isLoadingAllAchievements: isLoading,
        isErrorAllAchievements: isError,
        userAchievements: achievements,
    }
}