import {useQuery} from "@tanstack/react-query";
import {getUserById} from "@/services/userService.ts";


export function useUserById(id: string){
    const {isLoading, isError, data: user} = useQuery({
        queryKey: ['users', id],
        queryFn: () => getUserById(id)
    })

    return{
        isLoading,
        isError,
        user
    }
}