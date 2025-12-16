import {useChat, useSendMessageToChat} from "@/hooks/chat/useChat.ts";
import {ChatContainer, ConversationHeader, Message, MessageInput, MessageList} from "@chatscope/chat-ui-kit-react";
import keycloak from "@/auth/keycloak.ts";
import {useUser} from "@/hooks/user/useUser.ts";
import type {ChatMessage} from "@/model/chatMessage.ts";
import {type Friend} from "@/model/friend.ts";

export interface ChatMessageProps {
    friend: Friend;
}

export function ChatMessages({friend}: ChatMessageProps) {
    const {friendShipId} = friend
    const {messages, isError: isErrorUseChat, isLoading:isLoadingUseChat}= useChat(friendShipId)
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
                {messages?.map((message) => (
                    <ChatMessagePart key={message.messageId} message={message} />
                ))}
            </MessageList>
            <MessageInput
                placeholder="Type message here"
                onSend={(textContent) => {
                    sendMessage({
                        friendshipId: friendShipId,
                        messageText: textContent
                    })
                }}
            />
        </ChatContainer>
    )
}


function ChatMessagePart({message}: {message: ChatMessage}) {
    const ownId= keycloak.tokenParsed?.sub
    const direction= message.sender=== ownId ? "outgoing" : "incoming"

    const {isError, isLoading, user} = useUser(message.sender);


    if (isError) {
        return <div>error</div>
    }

    if (isLoading) {
        return <div>loading...</div>
    }


    return (
        <Message
            model={{
                direction: direction,
                message: message.messageText,
                position: 'single',
                sender: user?.displayName,
                sentTime: message.sendTime.toString(),
            }}
        />
    )
}