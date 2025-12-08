import axios from "axios";
import type {UserActivity} from "@/model/userActivity.ts";
import keycloak from "@/auth/keycloak.ts";


export async function postUserActivity(userActivityDto: UserActivity){

    const {data : addedUserActivity} = await axios.post("/api/analytics/platform-analytics", userActivityDto, {
        headers:{
            Authorization: `Bearer ${keycloak.token}`
        }
    });
    return addedUserActivity
}