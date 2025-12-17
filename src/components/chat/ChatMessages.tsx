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
    const {messages, isError: isErrorUseChat, isLoading:isLoadingUseChat}= useChat(friendShipId.id)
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
                <ChatMessageList messages={messages?? []}/>
            </MessageList>

            <MessageInput
                placeholder="Type message here"
                onSend={(textContent) => {
                    sendMessage({
                        friendshipId: friendShipId.id,
                        messageText: textContent
                    })
                }}
            />
        </ChatContainer>
    )
}

function ChatMessageList({ messages }: { messages: ChatMessage[]}) {
    console.log("ChatMessageList render, count:", messages.length);
    return (
        <>
            {messages.map((message, idx) => {
                const prev = idx > 0 ? messages[idx - 1] : undefined;

                const prevTime = prev
                    ? new Date(prev.sendTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                    : "";

                const prevUser = prev?.sender ?? "";

                return (
                    <ChatMessagePart
                        key={message.messageId}
                        message={message}
                        lastTime={prevTime}
                        lastUser={prevUser}
                    />
                );
            })}
        </>
    );
}

interface ChatMessagePartProps {
    message: ChatMessage,
    lastTime: string,
    lastUser: string
}
function ChatMessagePart({message, lastTime, lastUser}: ChatMessagePartProps) {
    const ownId= keycloak.tokenParsed?.sub;

    const ownMessage= message.sender=== ownId;
    const direction=  ownMessage ? "outgoing" : "incoming"

    const {isError, isLoading, user} = useUser(message.sender);


    if (isError) {
        return <div>error</div>
    }

    if (isLoading) {
        return <div>loading...</div>
    }



    const sentTime = new Date(message.sendTime).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
    });

    const messageHeader= (lastUser== message.sender && lastTime== sentTime)? <></> :
        <Message.Header
            sentTime={sentTime}
        />


    return (
        <Message
            model={{
                direction: direction,
                message: message.messageText,
                position: 'single',
                sender: user?.displayName,
                sentTime: message.sendTime.toString(),
            }}
        >
            {messageHeader}
        </Message>
    )
}


