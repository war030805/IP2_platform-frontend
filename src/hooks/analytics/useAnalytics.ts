import {useMutation} from "@tanstack/react-query";
import type {UserActivityDto} from "@/model/userActivityDto.ts";
import {postUserActivity} from "@/services/analyticsService.ts";


export function usePostUserAnalytic(){
    const {mutate: postUserAnalytic, isPending, isError, error} = useMutation({
        mutationFn: (userActivity: UserActivityDto) => postUserActivity(userActivity)
    })

    return {postUserAnalytic, isPending, isError, error}
}