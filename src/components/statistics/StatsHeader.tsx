import {ChevronLeft} from "lucide-react";

export function StatsHeader({ onBack }: { onBack: () => void }) {
    return (
        <header className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
                <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-lg border border-slate-700 transition-colors">
                    <ChevronLeft size={20} />
                </button>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white">Statistics Dashboard</h1>
                    <p className="text-slate-500 text-sm">Insights into your gaming habits and achievements</p>
                </div>
            </div>
        </header>
    );
}