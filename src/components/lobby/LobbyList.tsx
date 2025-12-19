
import {LobbyCard} from "@/components/lobby/LobbyCard.tsx";
import type {Lobby} from "@/model/lobby.ts";

export interface LobbyListProps {
    lobbies: Lobby[] | undefined;
}

export function LobbyList({lobbies}: LobbyListProps) {
    return (
        <div className="mt-5 gap-4 flex flex-col">
            {
                lobbies?.map((lobby) => (
                    <LobbyCard key={lobby.id} lobby={lobby}/>
                ))
            }
        </div>

    )
}