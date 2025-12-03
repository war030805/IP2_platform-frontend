import {useQuery} from "@tanstack/react-query";
import type {Friend, Friendship} from "@/model/friend.ts";
import {getFriendshipsFromUser} from "@/services/friendService.ts";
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

function mapFriendshipToFriend(friendship: Friendship, currentUserId: string): Friend {
    const friend =
        friendship.userA.id.id === currentUserId
            ? friendship.userB
            : friendship.userA;

    return {
        id: friend.id,
        name: friend.displayName,
        status: "offline", //friend.status ?? "offline",todo: implementeren
        level: 1, //friend.level ?? 1, todo: implementeren
        avatar: (friend.displayName ?? friend.username)
            .trim()
            .slice(0, 2)
            .toUpperCase()
    };
}