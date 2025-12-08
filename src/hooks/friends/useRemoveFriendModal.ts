import {useStopFriendship} from "@/hooks/friends/useFriends.ts";
import {useState} from "react";
import type {Friend} from "@/model/friend.ts";

export function useRemoveFriendModal() {
    const [removeOpen, setRemoveOpen] = useState(false);
    const [selectedFriend, setSelectedFriend] = useState<Friend | null>(null);

    const stopFriendshipMutation = useStopFriendship();

    const openRemoveModal = (friend: Friend) => {
        setSelectedFriend(friend);
        setRemoveOpen(true);
    };

    const closeRemoveModal = () => {
        setSelectedFriend(null);
        setRemoveOpen(false);
    };

    const handleRemoveFriend = () => {
        if (!selectedFriend) return;

        stopFriendshipMutation.mutate(selectedFriend.friendShipId, {
            onSuccess: closeRemoveModal
        });
    };

    return {
        removeOpen,
        selectedFriend,
        openRemoveModal,
        closeRemoveModal,
        handleRemoveFriend
    };
}