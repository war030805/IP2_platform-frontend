import type {ChatMessage} from "@/model/chatMessage.ts";
import keycloak from "@/auth/keycloak.ts";
import {useUser} from "@/hooks/user/useUser.ts";
import { Message } from "@chatscope/chat-ui-kit-react";

interface ChatMessageListProps{
    messages: ChatMessage[]
}

export function ChatMessageList({ messages }: ChatMessageListProps) {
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