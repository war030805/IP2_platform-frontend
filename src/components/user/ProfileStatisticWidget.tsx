import { Gamepad2, Trophy, Activity, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";
import type { ProfileStatistic } from "@/model/gameStatistics.ts";
import { useGame } from "@/hooks/game/useGame.ts";

interface Props {
    stats: ProfileStatistic;
}

export function ProfileStatsWidget({ stats }: Props) {
    const navigate = useNavigate();
    const { game } = useGame(stats.mostPlayedGameId ?? "");

    return (
        <div className="mt-8 group">
            <div className="flex items-center justify-between mb-4 px-2">
                <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-[0.2em]">
                    <Activity size={14} className="text-blue-500 animate-pulse" />
                    Gaming Identity
                </div>
                <div className="h-px flex-1 bg-gradient-to-r from-slate-800 to-transparent ml-4"></div>
            </div>

            <div className="bg-slate-900/40 backdrop-blur-sm border border-slate-800/60 rounded-3xl p-2 shadow-2xl">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-2">

                    <div className="bg-slate-950/40 p-5 rounded-2xl border border-white/[0.03] flex flex-col justify-center">
                        <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1">Time Played</p>
                        <div className="flex items-baseline gap-1">
                            <span className="text-3xl font-black text-white tracking-tight">
                                {stats.totalPlaytime.toFixed(1)}
                            </span>
                            <span className="text-slate-500 font-bold text-sm">h</span>
                        </div>
                    </div>

                    <div
                        onClick={() => stats.mostPlayedGameId && navigate(`/store/${stats.mostPlayedGameId}`)}
                        className="md:col-span-1 bg-blue-500/5 p-4 rounded-2xl border border-blue-500/10 flex items-center gap-4 cursor-pointer hover:bg-blue-500/10 transition-all duration-300 group/game"
                    >
                        <div className="relative size-14 shrink-0 shadow-2xl">
                            <div className="absolute inset-0 bg-blue-500/20 blur-lg rounded-full scale-75 opacity-0 group-hover/game:opacity-100 transition-opacity"></div>
                            <div className="relative h-full w-full bg-slate-800 rounded-xl overflow-hidden border border-slate-700 group-hover/game:border-blue-400 transition-colors">
                                {game?.image ? (
                                    <img src={game.image} alt="" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-slate-500"><Gamepad2 size={24} /></div>
                                )}
                            </div>
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="text-[10px] text-blue-400/80 uppercase font-black tracking-widest mb-0.5">Most Played</p>
                            <div className="flex items-center gap-1">
                                <p className="text-sm font-bold text-white truncate">{game?.name || "No data"}</p>
                                <ChevronRight size={14} className="text-slate-600 group-hover/game:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-950/40 p-5 rounded-2xl border border-white/[0.03] flex flex-col justify-center relative overflow-hidden">
                        <Trophy className="absolute -right-2 -bottom-2 text-blue-500/5 scale-150 rotate-12" size={80} />
                        <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1">Avg. Mastery</p>
                        <p className="text-3xl font-black text-blue-500 tracking-tight">{stats.completion.toFixed(0)}%</p>
                    </div>

                    <div className="bg-slate-950/40 p-5 rounded-2xl border border-white/[0.03] flex flex-col justify-center">
                        <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1">Library Size</p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-black text-white tracking-tight">{stats.totalGames}</span>
                            <span className="text-slate-500 font-bold text-xs uppercase">Games</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}