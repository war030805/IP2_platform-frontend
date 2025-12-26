import type {CosmeticItem} from "@/model/cosmeticItem.ts";
import {Coins, ShoppingCart} from "lucide-react";

interface Props {
    item: CosmeticItem;
    onPurchase?: () => void;
    disabled?: boolean;
    isOwned?: boolean;
}

export default function CosmeticItemCard({item, onPurchase, disabled, isOwned}: Props) {
    const getRarityColor = (rarity: string) => {
        switch (rarity) {
            case 'COMMON':
                return 'bg-gray-500 text-white';
            case 'RARE':
                return 'bg-blue-500 text-white';
            case 'EPIC':
                return 'bg-purple-600 text-white';
            case 'LEGENDARY':
                return 'bg-orange-500 text-white animate-pulse';
            default:
                return 'bg-gray-500 text-white';
        }
    };

    const getPreviewStyle = () => {
        const {primaryColor, secondaryColor} = item.style || {};
        if (primaryColor && secondaryColor) {
            return {background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`};
        }
        return {backgroundColor: primaryColor || '#374151'};
    }

    return (
        <div
            className="bg-gray-800 rounded-xl p-4 relative flex flex-col h-full border border-gray-700 hover:border-gray-500 transition-colors">

            <div
                className={`absolute top-6 right-6 px-2 py-0.5 rounded text-[10px] font-bold uppercase z-10 shadow-lg ${getRarityColor(item.rarity)}`}>
                {item.rarity}
            </div>

            <div
                className="h-40 rounded-lg mb-4 flex items-center justify-center overflow-hidden border border-gray-600 shadow-inner"
                style={item.type !== 'ICON' ? getPreviewStyle() : {backgroundColor: '#1f2937'}}
            >
                {item.type === 'ICON' && item.style?.imageUrl && (
                    <img src={item.style.imageUrl} alt={item.name} className="max-h-32 drop-shadow-xl"/>
                )}

                {item.type === 'FRAME' && (
                    <div className="relative w-28 h-28 flex items-center justify-center">
                        <img
                            src={item.style?.imageUrl ?? ""}
                            alt={item.name}
                            className="absolute inset-0 w-full h-full z-10 object-contain"
                        />
                    </div>
                )}

                {item.type === 'BACKGROUND' && (
                    <span className="text-white font-bold bg-black/20 px-3 py-1 rounded backdrop-blur-sm">Preview</span>
                )}
            </div>

            <div className="flex-grow">
                <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-lg leading-tight">{item.name}</h3>
                    <span className="text-[10px] text-gray-500 uppercase">{item.type}</span>
                </div>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{item.description}</p>
            </div>

            <div className="flex justify-between items-center mt-auto pt-3 border-t border-gray-700">
                <div className="flex items-center gap-1 text-yellow-400 font-bold">
                    <span>{item.price}</span>
                    <Coins size={16}/>
                </div>

                <button
                    onClick={onPurchase}
                    disabled={disabled || isOwned}
                    className={`px-4 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-2 text-white transition-all 
        ${isOwned
                        ? "bg-green-600/20 text-green-400 border border-green-600/50 cursor-default"
                        : "bg-purple-600 hover:bg-purple-500 active:scale-95"
                    } 
        ${disabled && !isOwned ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                    {isOwned ? (
                        <>
                            <div className="rounded-full"/>
                            Owned
                        </>
                    ) : (
                        <>
                            <ShoppingCart size={14}/> Purchase
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}