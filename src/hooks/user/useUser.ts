import type {ProfileVisibility, User} from "@/model/user"
import {getUserById, patchProfileVisibility, postUser, putUser} from "@/services/userService"
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query"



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

export function useUpdateProfileVisibility(userId: string) {
    const queryClient = useQueryClient();

    const { mutate: updateProfileVisibility, isPending, isError, error } = useMutation({
        mutationFn: (visibility: {
            statistics: ProfileVisibility;
            achievements: ProfileVisibility;
            progress: ProfileVisibility;
        }) => patchProfileVisibility(userId, visibility),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["users", userId] });
        }
    });

    return { updateProfileVisibility, isPending, isError, error };
}