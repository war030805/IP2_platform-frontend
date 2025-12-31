import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import type {FriendRequest, FriendRequestId} from "@/model/friend.ts";
import {
    acceptFriendRequest,
    addFriendRequest,
    deleteFriendRequest,
    getFriendRequestsForUser
} from "@/services/friendService.ts";
import axios from "axios";
import {toast} from "sonner";

export function useFriendRequests(){
    const { isLoading, isError, data: friendRequests } = useQuery<FriendRequest[]>({
        queryKey: ["friendRequests"],
        queryFn: () => getFriendRequestsForUser(),
    });

    return {
        isLoading,
        isError,
        friendRequests,
    };
}

export function useSendFriendRequest(
    removeSendingId: (id:string) => void
) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (friendsUserId: string) => addFriendRequest(friendsUserId),
        onSuccess: (data) => {
            removeSendingId(data.id.id)
            queryClient.invalidateQueries({queryKey: ["friendRequests"]})
        },
        onError: (error) => {
            if (axios.isAxiosError(error) && error.response?.status === 400) {
                toast.error("Friend request already sent!");
            } else {
                toast.error("Something went wrong");
            }
        }
    });
}

export function useCancelFriendRequest(){
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (friendRequestId: FriendRequestId) => deleteFriendRequest(friendRequestId),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["friendRequests"]})
    });
}

export function useAcceptFriendRequest() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (friendRequestId: FriendRequestId) => acceptFriendRequest(friendRequestId),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["friendRequests"]});
            queryClient.invalidateQueries({queryKey: ["friendships"]});
        }
    });
}