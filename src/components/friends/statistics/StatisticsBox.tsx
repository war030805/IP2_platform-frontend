
interface StatisticsBoxProps {
    className?: string;
    children?: React.ReactNode;
}

export function StatisticsBox({className, children} : StatisticsBoxProps) {
    return (
        <div className={`w-full p-6 bg-slate-900/80 rounded-lg border-2 border-slate-700/40 hover:scale-101 transition duration-500  ${className}`}>
            {children}
        </div>
    )
}