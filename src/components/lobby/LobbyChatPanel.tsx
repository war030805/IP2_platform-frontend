import {ChevronLeft, ChevronRight, MessageCircle} from "lucide-react";
import {Button} from "@/components/ui/button.tsx";
import {useState} from "react";
import {ChatLobbyMessages} from "@/components/chat/lobby/ChatLobbyMessages.tsx";
import type {Lobby} from "@/model/lobby.ts";


interface LobbyChatPanelProps {
    lobby: Lobby
}

export function LobbyChatPanel({lobby}: LobbyChatPanelProps) {
    const [chatOpen, setChatOpen] = useState(true);

    return (
        <aside
            className={[
                "relative shrink-0 transition-all duration-300",
                chatOpen ? "w-[380px]" : "w-[56px]",
            ].join(" ")}
        >

            <div className="sticky top-6">
                <div className="bg-[var(--card)] border border-slate-800 rounded-md overflow-hidden">
                    {/* header */}
                    <div className="flex items-center justify-between px-3 py-2 border-b border-slate-800">
                        <div className="flex items-center gap-2">
                            <MessageCircle size={16}/>
                            {chatOpen && <span className="text-sm font-semibold">Lobby chat</span>}
                        </div>

                        <Button
                            variant="ghost"
                            className="h-8 w-8 p-0"
                            onClick={() => setChatOpen(v => !v)}
                        >
                            {chatOpen ? <ChevronRight size={16}/> : <ChevronLeft size={16}/>}
                        </Button>
                    </div>

                    <div className={chatOpen ? "h-[520px] flex flex-col min-h-0 p-3" : "hidden"}>
                        <ChatLobbyMessages lobby={lobby}/>
                    </div>
                </div>

                {!chatOpen && (
                    <div className="mt-2 flex justify-center">
                        <span className="text-[11px] text-gray-500">Chat</span>
                    </div>
                )}
            </div>
        </aside>
    )
}