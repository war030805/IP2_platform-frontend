import {ActivityIcon, BarChart3, Clock, Search, Trophy} from "lucide-react";
import type {GameStatistic, StatisticSummary} from "@/model/gameStatistics.ts";
import {DetailBox} from "@/components/statistics/DetailBox.tsx";

interface LibraryPerformanceProps {
    statisticSummary: StatisticSummary;
    selectedGameId: string;
    setSelectedGameId: (id: string) => void;
    getGameName: (id: string) => string;
}

interface PerformanceTableProps {
    games: GameStatistic[];
    getGameName: (id: string) => string;
}

interface GameInspectorProps {
    stats: GameStatistic | undefined;
    gameName: string;
}

export function GamePerformance({
                                       statisticSummary,
                                       selectedGameId,
                                       setSelectedGameId,
                                       getGameName
                                   }: LibraryPerformanceProps) {
    const selectedGameStats = statisticSummary.games.find((g) => g.gameId === selectedGameId);

    return (
        <div className="bg-slate-900/50 rounded-xl border border-slate-800 overflow-hidden transition-all duration-300">
            <div className="p-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <BarChart3 size={18} className="text-blue-400" />
                    <h2 className="font-semibold text-white">
                        {selectedGameId === "all" ? "Mastery Overview" : "Game Inspector"}
                    </h2>
                </div>
                <div className="relative">
                    <select
                        className="appearance-none bg-slate-950 border border-slate-700 text-white py-1.5 pl-3 pr-8 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer w-full sm:w-48"
                        value={selectedGameId}
                        onChange={(e) => setSelectedGameId(e.target.value)}
                    >
                        <option value="all">All Games Overview</option>
                        {statisticSummary.games.map((game) => (
                            <option key={game.gameId} value={game.gameId}>
                                {getGameName(game.gameId)}
                            </option>
                        ))}
                    </select>
                    <Search className="absolute right-2 top-2 text-slate-500 pointer-events-none" size={14} />
                </div>
            </div>

            {selectedGameId === "all" ? (
                <PerformanceTable games={statisticSummary.games} getGameName={getGameName} />
            ) : (
                <GameInspector stats={selectedGameStats} gameName={getGameName(selectedGameId)} />
            )}
        </div>
    );
}

function PerformanceTable({ games, getGameName }: PerformanceTableProps) {
    return (
        <div className="overflow-x-auto animate-in fade-in duration-500">
            <table className="w-full text-left border-collapse">
                <thead className="bg-slate-950/50 text-slate-500 text-xs uppercase tracking-wider">
                <tr>
                    <th className="p-4 font-semibold">Game</th>
                    <th className="p-4 font-semibold">Playtime</th>
                    <th className="p-4 font-semibold">Completion</th>
                    <th className="p-4 font-semibold text-right">Last Played</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                {games.map((game) => (
                    <tr key={game.gameId} className="group hover:bg-white/[0.02] transition-colors">
                        <td className="p-4 font-medium text-slate-300">{getGameName(game.gameId)}</td>
                        <td className="p-4 text-slate-400">{game.hoursPlayed.toFixed(1)}h</td>
                        <td className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="flex-1 h-1.5 bg-slate-800 rounded-full max-w-[100px]">
                                    <div
                                        className="h-full bg-blue-500 rounded-full"
                                        style={{ width: `${game.completion}%` }}
                                    />
                                </div>
                                <span className="text-xs font-mono">{game.completion}%</span>
                            </div>
                        </td>
                        <td className="p-4 text-right text-slate-500 text-sm">
                            {game.lastPlayed && new Date(game.lastPlayed).getTime() > 0 ? (
                                new Date(game.lastPlayed).toLocaleDateString('en-US')
                            ) : (
                                <span className="text-slate-600 italic">Never played</span>
                            )}
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

function GameInspector({ stats, gameName }: GameInspectorProps) {
    if (!stats) return null;

    const totalMatches = stats.wins + stats.losses + stats.draws;
    const winRate = totalMatches > 0 ? ((stats.wins / totalMatches) * 100).toFixed(1) : "0";

    return (
        <div className="p-8 animate-in slide-in-from-bottom-2 fade-in duration-500">
            <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-1">{gameName}</h3>
                <p className="text-blue-400 text-sm font-medium flex items-center gap-2 uppercase tracking-wider">
                    <ActivityIcon size={14}/> Session Details
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

                <div className="space-y-6">
                    <div className="bg-slate-950/40 p-5 rounded-xl border border-slate-800/50 space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Match Record</span>
                            <span className="text-xs font-mono text-blue-400">{winRate}% Win Rate</span>
                        </div>
                        <div className="flex gap-2">
                            <div className="flex-1 bg-green-500/10 border border-green-500/20 p-2 rounded-lg text-center">
                                <p className="text-[10px] text-green-500 font-bold uppercase">Wins</p>
                                <p className="text-xl font-black text-white">{stats.wins}</p>
                            </div>
                            <div className="flex-1 bg-red-500/10 border border-red-500/20 p-2 rounded-lg text-center">
                                <p className="text-[10px] text-red-500 font-bold uppercase">Losses</p>
                                <p className="text-xl font-black text-white">{stats.losses}</p>
                            </div>
                            <div className="flex-1 bg-slate-800/30 border border-slate-700/50 p-2 rounded-lg text-center">
                                <p className="text-[10px] text-slate-500 font-bold uppercase">Draws</p>
                                <p className="text-xl font-black text-white">{stats.draws}</p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4 pt-2">
                        <div className="flex justify-between items-end text-slate-400 text-sm uppercase font-medium">
                            <span>Mastery</span>
                            <span className="text-4xl font-black text-blue-500">{stats.completion}%</span>
                        </div>
                        <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                            <div
                                className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-700"
                                style={{ width: `${stats.completion}%` }}
                            />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <DetailBox label="Hours Played" value={`${stats.hoursPlayed.toFixed(1)}h`} icon={<Clock size={16}/>} />
                    <DetailBox label="Achievements" value={`${stats.unlockedAchievements}/${stats.totalAchievements}`} icon={<Trophy size={16}/>} />

                    <div className="col-span-2 bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                        <p className="text-slate-500 text-[10px] mb-1 font-semibold uppercase tracking-wider">Latest Activity</p>
                        <p className="text-white text-sm font-medium italic">
                            {stats.lastPlayed && new Date(stats.lastPlayed).getTime() > 0 ? (
                                new Date(stats.lastPlayed).toLocaleDateString('en-US', { dateStyle: 'full' })
                            ) : (
                                "No sessions recorded yet"
                            )}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}