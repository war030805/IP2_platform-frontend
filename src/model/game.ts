export type Game = {
    gameId: string;
    name: string;
    description: string;
    image: string;
    genres: GameGenre[];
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
] as const;

export type GameGenre = (typeof GAME_GENRES)[number];  //todo: even overleggen hoe we dit beter kunnen doen?
