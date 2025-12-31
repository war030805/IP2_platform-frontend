import {useQuery} from "@tanstack/react-query";
import type {Statistics} from "@/model/statistics.ts";
import {getStatistics} from "@/services/statisticsService.ts";


export function useStatistics(gameId: string) {
    const {isLoading, isError, data: statistics} = useQuery<Statistics>({
        queryKey: ['statistics', gameId],
        queryFn: () => getStatistics(gameId)
        })
console.log("useStatistics", statistics)
    return {
        isLoading,
        isError,
        statistics
    }
}