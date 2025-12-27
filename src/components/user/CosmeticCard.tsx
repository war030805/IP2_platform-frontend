import type {CosmeticItem} from "@/model/cosmeticItem.ts";
import {cn} from "@/lib/utils.ts";

interface CosmeticCardProps {
    item: CosmeticItem;
    onEquip: () => void;
    disabled: boolean;
    isEquipped?: boolean;
}

export function CosmeticCard({ item, onEquip, disabled, isEquipped }: CosmeticCardProps) {
    return (
        <div
            onClick={() => !disabled && onEquip()}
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

            <div className="h-16 flex items-center justify-center">
                {item.type === "BACKGROUND" ? (
                    <div
                        className="h-16 w-24 rounded-md shadow-inner border border-white/20 overflow-hidden"
                        style={{ background: item.style?.primaryColor || "#374151" }}
                    />
                ) : (
                    <div className="relative h-16 w-16 flex items-center justify-center">
                        {item.style?.imageUrl ? (
                            <img
                                src={item.style.imageUrl}
                                alt={item.name}
                                className={cn(
                                    "object-contain transition-transform group-hover:scale-110",
                                    item.type === "FRAME" ? "h-full w-full" : "h-12 w-12"
                                )}
                            />
                        ) : (
                            <div className="h-12 w-12 bg-slate-700 rounded-full" />
                        )}
                    </div>
                )}
            </div>

            <p className="text-xs font-medium text-center text-slate-300 truncate w-full px-1">
                {item.name}
            </p>
        </div>
    );
}