import {useLobbyChat, useSendMessageToChat} from "@/hooks/chat/useFriendChat.ts";
import {ChatContainer, MainContainer, MessageInput, MessageList} from "@chatscope/chat-ui-kit-react";
import {LobbyChatType} from "@/model/chatMessage.ts";
import {ChatMessageList} from "@/components/chat/ChatMessageList.tsx";
import type {Lobby} from "@/model/lobby.ts";

export interface ChatLobbyMessagesProps {
    lobby: Lobby
}

export function ChatLobbyMessages({lobby}: ChatLobbyMessagesProps) {
    const {id} = lobby
    const {messages, isError: isErrorUseChat, isLoading:isLoadingUseChat}= useLobbyChat(id)
    const {sendMessage, isError: isErrorUseSendMessageToChat} = useSendMessageToChat()



    if (isErrorUseChat  || isErrorUseSendMessageToChat) {
        return <div>error</div>
    }

    if (isLoadingUseChat) {
        return <div>loading...</div>
    }



    return (
        <div className="cs-theme h-full min-h-0">
            <MainContainer style={{ height: "100%" }}>
                <ChatContainer>
                    <MessageList>
                        <ChatMessageList messages={messages?? []} chatType={LobbyChatType}/>
                    </MessageList>

                    <MessageInput
                        placeholder="Type message here"
                        onSend={(textContent) => {
                            sendMessage({
                                chatId: id,
                                messageText: textContent,
                                chatType:LobbyChatType,
                            })
                        }}
                    />
                </ChatContainer>
            </MainContainer>
        </div>

    )
}




