import axios from "axios";
import type {UserActivity} from "@/model/userActivity.ts";
import {useAuth} from "@/context/AuthContext.tsx";


export async function postUserActivity(userActivityDto: UserActivity){
    const{token} = useAuth()

    const {data : addedUserActivity} = await axios.post("/api/analytics/platform-analytics", userActivityDto, {
        headers:{
            Authorization: `Bearer ${token}`
        }
    });
    return addedUserActivity
}