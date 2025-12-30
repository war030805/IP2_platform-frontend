import {useSearchParams} from "react-router";
import {useFriends} from "@/hooks/friends/useFriends.ts";
import {Loading} from "@/components/shared/Loading.tsx";
import {Error} from "@/components/shared/Error.tsx";
import {ChatFriendListMessages} from "@/components/chat/friends/ChatFriendListMessages.tsx";

export function FriendChatPage() {
    const [searchParams] = useSearchParams();
    const friendId = searchParams.get("friendId");

    const { friends, isLoading, isError } = useFriends();
    if (isLoading) return <Loading name={"Loading friends..."}/>;
    if (isError) return <Error name={"Failed to fetch friends..."}/>;

    if (friendId==null) {
        return (
            <ChatFriendListMessages
                friends={friends}
                initialFriendId={friends[0].friendShipId.id}
            />
        )
    } else {
        return (
            <ChatFriendListMessages
                friends={friends}
                initialFriendId={friendId}
            />
        )
    }
}
