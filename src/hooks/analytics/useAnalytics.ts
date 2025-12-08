import {useMutation} from "@tanstack/react-query";
import type {UserActivity} from "@/model/userActivity.ts";
import {postUserActivity} from "@/services/analyticsService.ts";


export function usePostUserAnalytic(){
    const {mutate: postUserAnalytic, isPending, isError, error} = useMutation({
        mutationFn: (userActivity: UserActivity) => postUserActivity(userActivity)
    })

    return {postUserAnalytic, isPending, isError, error}
}