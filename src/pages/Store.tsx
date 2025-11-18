import type {Game} from "@/model/game.ts";
import {GamePageHeader} from "@/components/store/GamePageHeader.tsx";
import {GameGrid} from "@/components/store/GameGrid.tsx";

const games: Game[] = [
    {
        id:1,
        title: "Elden Quest",
        img: "https://www.historyhit.com/app/uploads/2021/10/Stronghold-750px.jpg",
        tags: ["Action RPG", "Multiplayer"],
        price: 39.99,
        owned: false,
    },
    {
        id:2,
        title: "Star Arena",
        img: "https://cdn.oneesports.gg/cdn-data/2023/06/LeagueofLegends_SoulFighter_Event_Arena_GameMode-1024x576.jpg",
        tags: ["Sci-Fi", "Shooter"],
        price: 24.99,
        reducedPrice: 21.00,
        owned: true,
    },
    {
        id:3,
        title: "Kingdom Rise",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwg95NWKwqs04tktYYXN5ri0a9d-yf5NxOaQ&s",
        tags: ["Fantasy", "Adventure"],
        price: 29.99,
        owned: false,
    },
    {
        id:4,
        title: "Metro Clash",
        img: "https://supercell.com/images/1dbb858f3f6afaa15549282a700eea78/clash-3-2436x1125.jpg",
        tags: ["Action", "Survival"],
        price: 19.99,
        reducedPrice: 14.99,
        owned: true,
    },
];

export function Store() {
    return (
        <div className="w-full px-4">
            <GamePageHeader />
            <GameGrid games={games} />
        </div>
    )
}