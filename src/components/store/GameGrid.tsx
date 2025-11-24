import type {Game} from "@/model/game.ts";
import {GameCard} from "@/components/store/GameCard.tsx";
import {useFavorites} from "@/hooks/game/useGame.ts";

interface GameCardProps {
    games: Game[];
}

export function GameGrid({games}: GameCardProps) {
    const { isFavorite, toggleFavorite } = useFavorites();


    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.map((game, idx) => (
                <GameCard key={idx} game={game} isFavorite={isFavorite(game.gameId)} onToggleFavorite={toggleFavorite} />
            ))}
        </div>
    )
}