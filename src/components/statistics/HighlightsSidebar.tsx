import {Star, Target, Trophy} from "lucide-react";
import type {StatisticSummary} from "@/model/gameStatistics.ts";

interface HighlightsSidebarProps {
    statisticSummary: StatisticSummary;
}

export function HighlightsSidebar({ statisticSummary }: HighlightsSidebarProps) {
    const completionRate = (statisticSummary.totalAchievementsUnlocked / (statisticSummary.totalAchievements || 1)) * 100;

    return (
        <div className="space-y-6">
            {statisticSummary.highestWinLossGame && (
                <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded-2xl p-6 relative overflow-hidden">
                    <Star className="absolute -right-4 -top-4 size-24 text-yellow-500/10 -rotate-12" />
                    <div className="flex items-center gap-2 text-yellow-500 mb-4 text-xs font-bold uppercase tracking-widest">
                        <Target size={16} /> Top Performer
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-1">{statisticSummary.highestWinLossGame.gameName}</h3>
                    <div className="text-4xl font-black text-yellow-500">{statisticSummary.highestWinLossGame.winLossRatio.toFixed(2)}</div>
                </div>
            )}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-yellow-500/20 rounded-lg"><Trophy className="text-yellow-500" size={24} /></div>
                    <h4 className="font-bold text-white">Global Progress</h4>
                </div>
                <div className="space-y-4">
                    <div className="flex justify-between items-end font-bold text-white">
                        <span className="text-3xl">{statisticSummary.totalAchievementsUnlocked}</span>
                        <span className="text-slate-500 mb-1">/ {statisticSummary.totalAchievements}</span>
                    </div>
                    <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400" style={{ width: `${completionRate}%` }} />
                    </div>
                    <p className="text-xs text-slate-500 text-center italic">
                        Unlocked {completionRate.toFixed(0)}% of all achievements.
                    </p>
                </div>
            </div>
        </div>
    );
}