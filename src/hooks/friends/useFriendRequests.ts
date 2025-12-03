import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import type {FriendRequest, FriendRequestId} from "@/model/friend.ts";
import {deleteFriendRequest, getFriendRequestsForUser} from "@/services/friendService.ts";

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

export function useCancelFriendRequest(){
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (friendRequestId: FriendRequestId) => deleteFriendRequest(friendRequestId),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["friendRequests"]})
    });
}