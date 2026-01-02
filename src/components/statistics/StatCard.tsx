export function StatCard({ icon, label, value, subtext }: { icon: React.ReactNode, label: string, value: string | number, subtext: string }) {
    return (
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl hover:border-slate-700 transition-colors group">
            <div className="flex items-center gap-3 text-slate-400 text-sm font-medium mb-3">
                {icon}
                {label}
            </div>
            <div className="text-3xl font-bold text-white group-hover:text-blue-400 transition-colors">
                {value}
            </div>
            <div className="text-xs text-slate-500 mt-1">
                {subtext}
            </div>
        </div>
    );
}