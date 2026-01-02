import {useQuery} from "@tanstack/react-query";
import type {GameStatistics, StatisticSummary} from "@/model/gameStatistics.ts";
import {getStatistics, getStatisticSummary} from "@/services/statisticsService.ts";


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