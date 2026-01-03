import axios from "axios";
import keycloak from "@/auth/keycloak.ts";
import type {GameStatistics, ProfileStatistic, StatisticSummary} from "@/model/gameStatistics.ts";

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

export async function getProfileStatistics(userId: string | undefined): Promise<ProfileStatistic> {
    const {data: profileStatistics} = await axios.get(`/api/gameSessions/statistic/profile/${userId}`, {
        headers: {
            Authorization: `Bearer ${keycloak.token}`
        }
    })
    return profileStatistics
}