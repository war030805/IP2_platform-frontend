import type {Game} from "@/model/game.ts";
import {GameCard} from "@/components/store/GameCard.tsx";

interface GameCardProps {
    games: Game[];
}

export function GameGrid({games}: GameCardProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.map((game, idx) => (
                <GameCard key={idx} game={game} />
            ))}
        </div>
    )
}