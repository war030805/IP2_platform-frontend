import {PurchaseOverlay} from "@/components/store/PurchaseOverlay.tsx";
import {BarChart2, Clock, Play, Trophy} from "lucide-react";
import {useLibrary} from "@/hooks/ownedGames/useLibrary.ts";
import {Loading} from "@/components/shared/Loading.tsx";
import {Error} from "@/components/shared/Error.tsx";
import {GameCard} from "@/components/library/GameCard.tsx";
import {useStatisticSummary} from "@/hooks/statistics/useStatistics.ts";
import {useNavigate} from "react-router";

interface LibraryProps {
    showOverlay: boolean;
    setClosed: (show: boolean) => void;
    success: boolean,
    setHasGames?: (hasGames: boolean) => void
}

export function Library({
                            success,
                            showOverlay,
                            setClosed,
                            setHasGames= () => {}
                        }: LibraryProps) {

    const navigate = useNavigate();
    const { isLoading, isError, statisticSummary } = useStatisticSummary()
    const {ownedGames} = useLibrary((hasGames) => setHasGames(hasGames));

    if (isLoading) {
        return <Loading name={"loading"}/>
    }

    if (isError) {
        return <Error name={"error"}/>
    }



    return (
        <div>
            {showOverlay && <PurchaseOverlay success={success} onClose={() => setClosed(true)}/>}

            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold">My Library</h1>
                    <p className="mt-3 text-gray-500">Your collection of games</p>
                </div>

                <button
                    onClick={() => navigate('/statistics')}
                    className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg border border-slate-600 transition-all text-sm font-medium"
                >
                    <BarChart2 size={18} className="text-blue-400" />
                    View Detailed Stats
                </button>
            </div>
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
                        <p className="font-bold">{statisticSummary?.totalHoursPlayed?.toFixed(2) ?? "0.00"}</p>
                    </div>
                </div>

                <div className="flex flex-1 gap-3 bg-[var(--card)] p-5 rounded-lg border-1 border-slate-700 ">
                    <div className="flex items-center justify-center size-[3em] rounded-lg bg-[rgb(67,32,4,0.5)]">
                        <Trophy size={24} className="text-yellow-400 opacity-100"/>
                    </div>
                    <div>
                        <p className="text-gray-400">Achievements</p>
                        <p className="font-bold">{statisticSummary?.totalAchievementsUnlocked}/{statisticSummary?.totalAchievements}</p>
                    </div>
                </div>
            </div>

            <div className="mt-7 grid grid-cols-4 gap-4">
                {ownedGames?.map(ownedGame => {
                    const gameStat = statisticSummary?.games.find(
                        stat => stat.gameId === ownedGame.gameDto.gameId
                    );

                    return (
                        <GameCard
                            key={ownedGame.gameDto.gameId}
                            game={ownedGame.gameDto}
                            stats={gameStat}
                        />
                    );
                })}
            </div>

            {ownedGames?.length === 0}

        </div>
    )
}