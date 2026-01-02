import axios from "axios";
import keycloak from "@/auth/keycloak.ts";
import type {GameStatistics, StatisticSummary} from "@/model/gameStatistics.ts";

export async function getStatistics(gameId: string | undefined): Promise<GameStatistics> {
    const {data: statistics} = await axios.get<GameStatistics>(`/api/gameSessions/statistic/${gameId}`, {
        headers: {
            Authorization: `Bearer ${keycloak.token}`
        }
    })
    return statistics
}

export async function getStatisticSummary() {
    const {data: statisticSummary} = await axios.get<StatisticSummary>(`/api/gameSessions/statistic/summary`, {
        headers: {
            Authorization: `Bearer ${keycloak.token}`
        }
})
    return statisticSummary
}