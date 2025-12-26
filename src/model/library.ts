import type {Game} from "@/model/game.ts";

export default interface OwnedGameViewModel{
    gameDto: Game
    userId: string,
    hoursPlayed: number
    lastPlayedTime: Date
}