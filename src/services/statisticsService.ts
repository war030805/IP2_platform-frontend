import axios from "axios";
import keycloak from "@/auth/keycloak.ts";
import type {Statistics} from "@/model/statistics.ts";

export async function getStatistics(gameId: string | undefined): Promise<Statistics> {
    const {data: statistics} = await axios.get<Statistics>(`/api/gameSessions/statistic/${gameId}`, {
        headers: {
            Authorization: `Bearer ${keycloak.token}`
        }
    })
    return statistics
}