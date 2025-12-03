import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getAllUsers, getUserById, postUser, putUser} from "@/services/userService.ts";
import type {User} from "@/model/user.ts";


export function useUser(id: string){
    const {isLoading, isError, data: user} = useQuery({
        queryKey: ['users', id],
        queryFn: () => getUserById(id),
        retry: false
    })

    return{
        isLoading,
        isError,
        user
    }
}

export function useUsers(){
    const {isLoading, isError, data: users} = useQuery<User[]>({
        queryKey: ['users'],
        queryFn: () => getAllUsers(),
        retry: false
    })

    return{
        isLoading,
        isError,
        users
    }
}

export function useAddUser(){
    const queryClient = useQueryClient()

    const {mutate: addUser, isPending, isError, error} = useMutation({
        mutationFn: (user: User) => postUser(user),
        onSuccess: async (user: User) => {
            await queryClient.invalidateQueries({queryKey: ["users", user.id.id]})
        }
    })

    return {addUser, isPending, isError, error}

}

export function useUpdateUser(){
    const queryClient = useQueryClient()

    const {mutate: updateUser, isPending, isError, error} = useMutation({
        mutationFn: (user: User) => putUser(user),
        onSuccess: async (user: User) => {
            await queryClient.invalidateQueries({queryKey: ["users", user.id.id]})
        }
    })

    return {updateUser, isPending, isError, error}
}