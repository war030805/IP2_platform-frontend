import {useQuery} from "@tanstack/react-query";
import type {GameStatistics, ProfileStatistic, StatisticSummary} from "@/model/gameStatistics.ts";
import {getProfileStatistics, getStatistics, getStatisticSummary} from "@/services/statisticsService.ts";


export function useStatistics(gameId: string) {
    const {isLoading, isError, data: statistics} = useQuery<GameStatistics>({
        queryKey: ['statistics', gameId],
        queryFn: () => getStatistics(gameId)
        })

    return {
        isLoading,
        isError,
        statistics
    }
}

export function useStatisticSummary() {
    const {isLoading, isError, data: statisticSummary} = useQuery<StatisticSummary>({
        queryKey: ['statistics'],
        queryFn: () => getStatisticSummary()
    })

    return {
        isLoading,
        isError,
        statisticSummary,
    }
}

export function useProfileStatistics(userId: string | undefined) {
    const {isLoading, isError, data: profileStatistics} = useQuery<ProfileStatistic>({
        queryKey: ['statistics', userId],
        queryFn: () => getProfileStatistics(userId)
    })
    console.log(profileStatistics)
    return {
        isLoading,
        isError,
        profileStatistics,
    }
}