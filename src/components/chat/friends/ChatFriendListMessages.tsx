import {useFriends} from "@/hooks/friends/useFriends.ts";
import {useEffect, useState} from "react";
import {Conversation, ConversationList, MainContainer, Sidebar} from "@chatscope/chat-ui-kit-react";
import {ChatFriendMessages} from "@/components/chat/friends/ChatFriendMessages.tsx";

export function ChatFriendListMessages() {
    const { friends = [], isLoading, isError } = useFriends();

    const [friendshipId, setFriendshipId] = useState<string>("");

    useEffect(() => {
        if (!friendshipId && friends.length > 0) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setFriendshipId(friends[0].friendShipId.id);
        }
    }, [friends, friendshipId]);

    const selectedFriend = friends.find(f => f.friendShipId.id === friendshipId);

    if (isLoading) return <p>Loading friends...</p>;
    if (isError) return <p>Failed to load friends</p>;
    if (friends.length === 0) return <div>you have no friends</div>;

    return (
        <div className="cs-theme" style={{ position: "relative", height: "80vh" }}>
            <MainContainer style={{ height: "100%" }}>
                <Sidebar position="left">
                    <ConversationList>
                        {friends.map((friend) => (
                            <Conversation
                                key={friend.friendShipId.id}
                                name={friend.name}
                                active={friend.friendShipId.id === friendshipId}
                                onClick={() => setFriendshipId(friend.friendShipId.id)}
                            />
                        ))}
                    </ConversationList>
                </Sidebar>

                {selectedFriend ? (
                    <ChatFriendMessages friend={selectedFriend} />
                ) : (
                    <div style={{ padding: 16 }}>Select a friend to start chatting</div>
                )}
            </MainContainer>
        </div>
    );
}