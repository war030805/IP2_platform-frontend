export function DetailBox({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) {
    return (
        <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800 h-full flex flex-col justify-between">
            <div>
                <div className="text-blue-400 mb-2">
                    {icon}
                </div>
                <p className="text-slate-500 text-[10px] font-semibold uppercase tracking-wider">
                    {label}
                </p>
            </div>
            <p className="text-xl font-bold text-white mt-1">
                {value}
            </p>
        </div>
    );
}