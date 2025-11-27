import axios from "axios";
import type {UserActivityDto} from "@/model/userActivityDto.ts";
import keycloak from "@/auth/keycloak.ts";


export async function postUserActivity(userActivityDto: UserActivityDto){
    const {data : addedUserActivity} = await axios.post("/api/analytics/platform-analytics", userActivityDto, {
        headers:{
            Authorization: `Bearer ${keycloak.token}`
        }
    });
    return addedUserActivity
}