import type {Lobby} from "@/model/lobby.ts";
import {useEffect, useRef} from "react";

export function useLobbyWatcher(
    lobby: Lobby | undefined,
    onFailedToOpenGame: () => void
) {
    const hasOpenedGameRef = useRef(false);

    useEffect(() => {
        if (!lobby) return;

        if (
            lobby.lobbyStatus === "PLAYING" &&
            !hasOpenedGameRef.current &&
            lobby.toGameUrl
        ) {
            const gameWindow = window.open(lobby.toGameUrl, "_blank");

            const blocked = !gameWindow

            if (blocked) {
                onFailedToOpenGame(); // géén setState hier
            } else {
                hasOpenedGameRef.current = true;
            }
        }
    }, [lobby, onFailedToOpenGame]);
}