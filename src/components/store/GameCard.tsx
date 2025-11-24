import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card.tsx";
import {Badge} from "@/components/ui/badge.tsx";
import {Button} from "@/components/ui/button.tsx";
import { motion } from "framer-motion";
import type {Game} from "@/model/game.ts";
import {AiFillHeart, AiFillStar, AiOutlineHeart, AiOutlineStar} from "react-icons/ai";
import {useLibrary} from "@/hooks/ownedGames/useLibrary.ts";

interface GameCardProps {
    game: Game;
    isFavorite: boolean;
    onToggleFavorite: (gameId: string) => void;
}

export function GameCard({ game, isFavorite, onToggleFavorite}: GameCardProps) {
    const {ownedGames} = useLibrary()
    const owned = ownedGames?.some(ownedGame => ownedGame.gameDto.gameId === game.gameId) ?? false;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <Card className="rounded-2xl shadow-md overflow-hidden group">
                <div className="overflow-hidden">
                    <div className="relative">
                        <img
                            src={game.image}
                            alt={game.name}
                            className="w-full h-40 object-cover transition-transform duration-300 ease-out group-hover:scale-110"
                        />

                        <button
                            className="absolute top-2 right-2 text-3xl transition transform hover:scale-110"
                            onClick={() => onToggleFavorite(game.gameId)}
                        >
                            {isFavorite ? (
                                <AiFillHeart className="text-red-500 drop-shadow-md" />
                            ) : (
                                <AiOutlineHeart className="text-white drop-shadow-md" />
                            )}
                        </button>
                    </div>
                </div>

                <CardHeader>
                    <CardTitle>{game.name}</CardTitle>

                    <div className="flex items-center mt-1 gap-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <span key={i} className="text-yellow-400">
                                {i < game.rating ? <AiFillStar size={16} /> : <AiOutlineStar size={16} />}
                            </span>
                        ))}
                        <span className="ml-2 text-sm text-gray-500">{game.rating}/5</span>

                        <span className={`ml-2 px-2 py-0.5 rounded-full text-xs font-semibold ${
                            game.status === "AVAILABLE"
                                ? "bg-green-100 text-green-800"
                                : game.status === "COMING_SOON"
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-gray-100 text-gray-800"
                        }`}>
                            {game.status.replace("_", " ")}
                        </span>
                    </div>
                </CardHeader>

                <CardContent className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                        {game.genres.map((genre, g) => (
                            <Badge key={g} variant="secondary" className="rounded-full px-3 py-1 text-xs">
                                {genre}
                            </Badge>
                        ))}
                    </div>

                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            { !owned ? (
                                <>
                                    {game.reducedPrice ? (
                                        <>
                                            <p className="text-gray-500 line-through">€ {formatPrice(game.price)}</p>
                                            <p className="text-green-600 font-semibold">€ {formatPrice(game.reducedPrice)}</p>
                                        </>
                                    ) : (
                                        <p className="text-green-600 font-semibold">€ {formatPrice(game.price)}</p>
                                    )}
                                </>
                            ) : (
                                <p className="text-gray-500">OWNED</p>
                            ) }

                        </div>

                        {/*{game.owned ? (*/}
                        {/*    <Button disabled className="opacity-70">*/}
                        {/*        ✔ Owned*/}
                        {/*    </Button>*/}
                        {/*) : (*/}
                        {/*    <Button>Add To Cart</Button>*/}
                        {/*/!*)}*!/todo: opzoeken in library*/}
                        { !owned &&
                            <Button>Add To Cart</Button>
                        }
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
}

function formatPrice(price: number) {
    return price % 1 === 0 ? `${price}.-` : price.toFixed(2);
}