import {useState} from "react";
import {Conversation, ConversationList, MainContainer, Sidebar} from "@chatscope/chat-ui-kit-react";
import {ChatFriendMessages} from "@/components/chat/friends/ChatFriendMessages.tsx";
import type {Friend} from "@/model/friend.ts";

interface ChatFriendListMessagesProps {
    initialFriendId: string;
    friends: Friend[];
}
export function ChatFriendListMessages({initialFriendId, friends}: ChatFriendListMessagesProps) {

    const [friendshipId, setFriendshipId] = useState<string>(initialFriendId);

    const selectedFriend = friends.find(f => f.friendShipId.id === friendshipId);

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