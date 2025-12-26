import type {CosmeticItem} from "@/model/cosmeticItem.ts";
import {cn} from "@/lib/utils.ts";

interface CosmeticCardProps {
    item: CosmeticItem;
    onEquip: () => void;
    disabled: boolean;
    isEquipped?: boolean;    // nieuw
}

export function CosmeticCard({ item, onEquip, disabled, isEquipped }: CosmeticCardProps) {
    return (
        <div
            onClick={() => !disabled && onEquip()}
            className={cn(
                "relative group cursor-pointer p-3 border-2 rounded-xl transition-all hover:scale-105 min-w-[120px]",
                disabled && "opacity-50 cursor-not-allowed"
            )}
        >
            {isEquipped && (
                <span className="absolute top-2 right-2 bg-yellow-400 text-black text-xs px-2 py-0.5 rounded">
                    Equipped
                </span>
            )}

            <div className="flex flex-col items-center justify-center gap-2">
                {item.type === "BACKGROUND" ? (
                    <div
                        className="h-16 w-24 rounded-md shadow-inner border border-white/20"
                        style={{ background: item.style?.primaryColor || "#374151" }}
                    />
                ) : (
                    <div className="relative h-16 w-16 flex items-center justify-center">
                        {item.style?.imageUrl ? (
                            <img
                                src={item.style.imageUrl}
                                alt={item.name}
                                className={cn("object-contain", item.type === "FRAME" ? "h-full w-full" : "h-12 w-12")}
                            />
                        ) : (
                            <div className="h-12 w-12 bg-gray-200 rounded-full" />
                        )}
                    </div>
                )}
                <p className="text-xs font-medium text-center truncate w-full px-1">
                    {item.name}
                </p>
            </div>
        </div>
    );
}