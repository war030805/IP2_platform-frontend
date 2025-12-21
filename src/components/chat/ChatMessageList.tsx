import {type ChatMessage, type ChatType, sendMessageTimeToHourAndMinutes} from "@/model/chatMessage.ts";
import keycloak from "@/auth/keycloak.ts";
import {useUser} from "@/hooks/user/useUser.ts";
import {Message, MessageSeparator} from "@chatscope/chat-ui-kit-react";

interface ChatMessageListProps{
    messages: ChatMessage[]
    chatType:ChatType
}

export function ChatMessageList({ messages, chatType }: ChatMessageListProps) {
    return (
        <>
            {messages.map((message, idx) => {
                const prev = idx > 0 ? messages[idx - 1] : undefined;

                const prevTime = prev
                    ? sendMessageTimeToHourAndMinutes(prev)
                    : "";

                const prevUser = prev?.sender ?? "";

                if (message.messageType=="SYSTEM") {
                    return <MessageSeparator
                        key={message.messageId}
                        content={message.messageText}
                    />
                }

                return (
                    <ChatMessagePart
                        key={message.messageId}
                        message={message}
                        lastTime={prevTime}
                        lastUser={prevUser}
                        chatType={chatType}
                    />
                );
            })}
        </>
    );
}

interface ChatMessagePartProps {
    message: ChatMessage,
    lastTime: string,
    lastUser: string,
    chatType:ChatType
}
function ChatMessagePart({message, lastTime, lastUser, chatType}: ChatMessagePartProps) {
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


    const sentTime = sendMessageTimeToHourAndMinutes(message)

    let messageHeader= <></>;

    if (!(lastUser== message.sender && lastTime== sentTime)) {
        switch (chatType) {
            case "FRIENDS": messageHeader=<Message.Header sentTime={sentTime} />; break;
            case "LOBBY": messageHeader=<Message.Header sentTime={sentTime} sender={user?.displayName}/>; break;
        }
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
        >
            {messageHeader}
        </Message>
    )
}

