import {useStatisticSummary} from "@/hooks/statistics/useStatistics.ts";
import {useLibrary} from "@/hooks/ownedGames/useLibrary.ts";
import {useNavigate} from "react-router";
import {useState} from "react";
import {Loading} from "@/components/shared/Loading.tsx";
import {Error} from "@/components/shared/Error.tsx";
import {Calendar, Clock} from "lucide-react";
import {HighlightsSidebar} from "@/components/statistics/HighlightsSidebar.tsx";
import {GamePerformance} from "@/components/statistics/GamePerformance.tsx";
import {StatCard} from "@/components/statistics/StatCard.tsx";
import {StatsHeader} from "@/components/statistics/StatsHeader.tsx";

export function StatisticsPage() {
    const { isLoading, isError, statisticSummary } = useStatisticSummary();
    const { ownedGames } = useLibrary();
    const navigate = useNavigate();
    const [selectedGameId, setSelectedGameId] = useState<string>("all");

    if (isLoading) return <Loading name="statistics" />;
    if (isError) return <Error name="failed to load stats" />;
    if (!statisticSummary) return null;

    const getGameName = (id: string) => {
        const game = ownedGames?.find(g => g.gameDto.gameId === id);
        return game ? game.gameDto.name : id;
    };

    return (
        <div className="max-w-7xl mx-auto p-8 bg-[#0a0a0b] min-h-screen text-slate-200">
            <StatsHeader onBack={() => navigate(-1)} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {/* Algemene uren/dagen kaarten */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <StatCard
                            icon={<Clock className="text-purple-400" />}
                            label="Total Playtime"
                            value={`${statisticSummary.totalHoursPlayed.toFixed(1)}h`}
                            subtext={`Across ${statisticSummary.games.length} active titles`}
                        />
                        <StatCard
                            icon={<Calendar className="text-green-400" />}
                            label="Active Days"
                            value={`${statisticSummary.totalDaysPlayed.toFixed(0)} Days`}
                            subtext={`Average session: ${statisticSummary.averageHoursPlayed.toFixed(1)}h`}
                        />
                    </div>

                    {/* De dynamische container (Tabel of Inspector) */}
                    <GamePerformance
                        statisticSummary={statisticSummary}
                        selectedGameId={selectedGameId}
                        setSelectedGameId={setSelectedGameId}
                        getGameName={getGameName}
                    />
                </div>

                {/* Rechter zijbalk */}
                <HighlightsSidebar statisticSummary={statisticSummary} />
            </div>
        </div>
    );
}