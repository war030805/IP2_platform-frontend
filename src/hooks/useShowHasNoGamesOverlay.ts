import {useState} from "react";


export function useShowHasNoGamesOverlay() {
    const [hasNoGames, setHasNoGames] = useState(false);
    const [hasClosedNoGamesOverlay, setHasClosedNoGamesOverlay] = useState(false);

    return {
        showHasNoGamesOverlay: hasNoGames && !hasClosedNoGamesOverlay,
        setHasNoGames,
        setHasClosedNoGamesOverlay,
    }
}