import {useFriendChat, useSendMessageToChat} from "@/hooks/chat/useFriendChat.ts";
import {ChatContainer, ConversationHeader, MessageInput, MessageList} from "@chatscope/chat-ui-kit-react";
import {FriendsChatType} from "@/model/chatMessage.ts";
import {type Friend} from "@/model/friend.ts";
import {ChatMessageList} from "@/components/chat/ChatMessageList.tsx";

export interface ChatFriendMessageProps {
    friend: Friend;
}

export function ChatFriendMessages({friend}: ChatFriendMessageProps) {
    const {friendShipId} = friend
    const {messages, isError: isErrorUseChat, isLoading:isLoadingUseChat}= useFriendChat(friendShipId.id)
    const {sendMessage, isError: isErrorUseSendMessageToChat} = useSendMessageToChat()


    if (isErrorUseChat  || isErrorUseSendMessageToChat) {
        return <div>error</div>
    }

    if (isLoadingUseChat) {
        return <div>loading...</div>
    }



    return (
        <ChatContainer>
            <ConversationHeader>
                <ConversationHeader.Content
                    userName={friend.name}
                />
            </ConversationHeader>
            <MessageList>
                <ChatMessageList messages={messages?? []} chatType={FriendsChatType}/>
            </MessageList>

            <MessageInput
                placeholder="Type message here"
                onSend={(textContent) => {
                    sendMessage({
                        chatId: friendShipId.id,
                        messageText: textContent,
                        chatType:FriendsChatType
                    })
                }}
            />
        </ChatContainer>
    )
}




