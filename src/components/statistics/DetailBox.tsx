export function DetailBox({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) {
    return (
        <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800">
            <p className="text-slate-500 text-xs mb-1 font-semibold uppercase tracking-wider flex items-center gap-2">
                {icon} {label}
            </p>
            <p className="text-xl font-bold text-white">
                {value}
            </p>
        </div>
    );
}