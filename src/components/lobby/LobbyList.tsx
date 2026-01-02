import {LobbyCard} from "@/components/lobby/LobbyCard.tsx";
import type {Lobby} from "@/model/lobby.ts";
import {Button} from "@/components/ui/button.tsx";
import {useState} from "react";

export interface LobbyListProps {
    lobbies: Lobby[] | undefined;
}

export function LobbyList({lobbies}: LobbyListProps) {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    if (!lobbies || lobbies.length === 0) {
        return <p className="text-gray-500 mt-5">No lobbies available.</p>;
    }

    const totalPages = Math.ceil(lobbies.length / itemsPerPage);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentLobbies = lobbies.slice(startIndex, endIndex);

    return (
        <div className="mt-5 gap-4 flex flex-col">
            {currentLobbies.map((lobby) => (
                <LobbyCard key={lobby.id} lobby={lobby} />
            ))}

            {/*Navigation for pagination*/}
            <div className="flex justify-center gap-2 mt-4">
                <Button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((prev) => prev - 1)}
                >
                    Previous
                </Button>
                <span className="flex items-center px-2">{currentPage} / {totalPages}</span>
                <Button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((prev) => prev + 1)}
                >
                    Next
                </Button>
            </div>
        </div>

    )
}