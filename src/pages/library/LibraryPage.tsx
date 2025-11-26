import {Clock, Play, Trophy} from "lucide-react";
import {GameCard} from "@/components/library/GameCard.tsx";
import {useLibrary} from "@/hooks/ownedGames/useLibrary.ts";
import {useSearchParams} from "react-router";
import {PurchaseOverlay} from "@/components/store/PurchaseOverlay.tsx";
import {useState} from "react";

export function LibraryPage(){
    const { ownedGames } = useLibrary();

    const [searchParams] = useSearchParams();
    const orderId = searchParams.get("orderId");

    const [closed, setClosed] = useState(false);

    const showOverlay = orderId !== null && !closed;
    const success = orderId !== null;


    return (
        <div>
            {showOverlay && <PurchaseOverlay success={success} onClose={() => setClosed(true)} />}

            <h1 className="text-2xl font-bold">
                My Library
            </h1>
            <p className="mt-3 text-gray-500">
                Your collection of games
            </p>
            <div className="mt-6 flex gap-4">
                <div className="flex flex-1 gap-3 bg-[var(--card)] p-5 rounded-lg border-1 border-slate-700 ">
                    <div className="flex items-center justify-center size-[3em] rounded-lg bg-[rgb(28,57,142,0.5)]">
                        <Play size={24} className="text-blue-400 opacity-100"/>
                    </div>
                    <div>
                        <p className="text-gray-400">Total Games</p>
                        <p className="font-bold">{ownedGames?.length}</p>
                    </div>
                </div>

                <div className="flex flex-1 gap-3 bg-[var(--card)] p-5 rounded-lg border-1 border-slate-700 ">
                    <div className="flex items-center justify-center size-[3em] rounded-lg bg-[rgb(60,3,102,0.5)]">
                        <Clock size={24} className="text-purple-400 opacity-100"/>
                    </div>
                    <div>
                        <p className="text-gray-400">Hours Played</p>
                        <p className="font-bold">{ownedGames?.map(g => g.hoursPlayed).reduce((sum, h) => sum + h, 0)}</p>
                    </div>
                </div>

                <div className="flex flex-1 gap-3 bg-[var(--card)] p-5 rounded-lg border-1 border-slate-700 ">
                    <div className="flex items-center justify-center size-[3em] rounded-lg bg-[rgb(67,32,4,0.5)]">
                        <Trophy size={24} className="text-yellow-400 opacity-100"/>
                    </div>
                    <div>
                        <p className="text-gray-400">Achievements</p>
                        <p className="font-bold">95/165</p>
                    </div>
                </div>
            </div>

            <div className="mt-7 grid grid-cols-4 gap-4">
                {ownedGames?.map(ownedGame => (
                    <GameCard
                        gameId={ownedGame.gameDto.gameId}
                        rating={String(ownedGame.gameDto.rating)}
                        name={ownedGame.gameDto.name}
                        imageUrl={ownedGame.gameDto.image}
                        genre={ownedGame.gameDto.genres.join(" ")}
                        percentageComplete="48"
                        hoursPlayed={String(ownedGame.hoursPlayed)}
                        achievementMax="50"
                        achievementDone="24"
                        lastPlayed="Today"
                    />
                ))
                }
            </div>

        </div>
    )
}