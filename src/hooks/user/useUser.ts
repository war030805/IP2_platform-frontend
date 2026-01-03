import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {
    deleteAllNotifications,
    getAllUsers, getNotifications,
    getUserById,
    patchProfileVisibility,
    postUser,
    putUser, readAllNotifications,
    updateUserStatus
} from "@/services/userService.ts";
import type {Notification, ProfileVisibility, User, UserStatus} from "@/model/user.ts";
import {useCallback} from "react";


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

export function useSetUserStatus() {
    const setStatus = useCallback(async (status:UserStatus ) => {
        try {
            await updateUserStatus(status);
        } catch (err) {
            console.error("Failed to set user status", err);
        }
    }, []);

    return { setStatus };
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

export function useNotifications() {
    const {
        isLoading,
        isError,
        data: notifications
    } = useQuery<Notification[]>({
        queryKey: ['notifications'],
        queryFn: getNotifications,
        retry: false
    });

    return {
        isLoading,
        isError,
        notifications
    };
}

export function useReadAllNotifications() {
    const queryClient = useQueryClient();

    const { mutate: markAllAsRead, isPending, isError, error } = useMutation({
        mutationFn: readAllNotifications,
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["notifications"] });
        },
        onError: (error) => {
            console.error("Failed to mark all notifications as read", error);
        },
    });

    return { markAllAsRead, isPending, isError, error };
}

export function useDeleteAllNotifications() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteAllNotifications,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["notifications"] });
        },
        onError: (error) => {
            console.error("Failed to delete all notifications", error);
        },
    });
}