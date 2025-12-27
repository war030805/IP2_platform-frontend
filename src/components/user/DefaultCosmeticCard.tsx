import {cn} from "@/lib/utils.ts";
import {Ban} from "lucide-react";

interface DefaultCosmeticCardProps {
    label: string;
    isEquipped: boolean;
    disabled: boolean;
    onUnequip: () => void;
}

export function DefaultCosmeticCard({ label, isEquipped, disabled, onUnequip }: DefaultCosmeticCardProps) {
    return (
        <div
            onClick={() => !disabled && onUnequip()}
            className={cn(
                "relative group cursor-pointer p-3 border-2 rounded-xl min-w-[120px] transition-all hover:scale-105 flex flex-col items-center justify-center gap-2",
                isEquipped
                    ? "border-yellow-400 bg-yellow-400/5"
                    : "border-slate-700 hover:border-slate-500 bg-slate-800/50",
                disabled && "opacity-50 cursor-not-allowed"
            )}
        >
            {isEquipped && (
                <span className="absolute top-2 right-2 bg-yellow-400 text-black text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                    Equipped
                </span>
            )}

            <div className={cn(
                "h-16 w-16 rounded-full flex items-center justify-center transition-colors border-2",
                isEquipped
                    ? "bg-slate-700 border-yellow-400/20"
                    : "bg-slate-800 border-dashed border-slate-600 group-hover:border-slate-400"
            )}>
                <Ban className={cn(
                    "h-8 w-8",
                    isEquipped ? "text-yellow-400" : "text-slate-500 group-hover:text-slate-300"
                )} />
            </div>

            <p className="text-xs font-medium text-center text-slate-300 truncate w-full px-1">
                Default {label}
            </p>
        </div>
    );
}