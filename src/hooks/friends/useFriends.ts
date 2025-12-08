import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import type {Friend, Friendship, FriendshipId} from "@/model/friend.ts";
import {getFriendshipsFromUser, stopFriendship} from "@/services/friendService.ts";
import keycloak from "@/auth/keycloak.ts";

export function useFriends() {
    const { isLoading, isError, data } = useQuery<Friendship[]>({
        queryKey: ["friendships"],
        queryFn: () => getFriendshipsFromUser(),
    });

    const currentUserId = keycloak.tokenParsed?.sub;

    const friends = data
        ? data.map(f => mapFriendshipToFriend(f, currentUserId!))
        : [];

    return {
        isLoading,
        isError,
        friends,
    };
}

export function useStopFriendship() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (friendshipId: FriendshipId) => stopFriendship(friendshipId),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["friendships"]})
    });
}

function mapFriendshipToFriend(friendship: Friendship, currentUserId: string): Friend {
    const friend =
        friendship.userA.id.id === currentUserId
            ? friendship.userB
            : friendship.userA;

    return {
        id: friend.id,
        friendShipId: friendship.friendshipId,
        name: friend.displayName,
        status: "online", //friend.status ?? "offline",todo: implementeren
        level: 1, //friend.level ?? 1, todo: implementeren
        avatar: (friend.displayName ?? friend.username)
            .trim()
            .slice(0, 2)
            .toUpperCase()
    };
}