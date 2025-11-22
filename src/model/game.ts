export type Game = {
    gameId: string;
    name: string;
    description: string;
    image: string;
    genre: string;
    rating: number;
    status: string;
    price: number;
    reducedPrice: number;
}

export const GAME_GENRES = [
    "action",
    "adventure",
    "scifi",
    "rpg",
    "strategy",
    "shooter",
    "sports",
    "racing",
    "puzzle",
] as const; //todo: even overleggen hoe we dit beter kunnen doen?
