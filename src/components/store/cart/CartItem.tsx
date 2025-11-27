import type {Game} from "@/model/game.ts";

interface CartItemProps{
    item: Game;
    onRemove: () => void;
}

export function CartItem({ item, onRemove }: CartItemProps) {
    return (
        <div className="flex justify-between items-center">
            <div>
                <p className="font-semibold">{item.name}</p>
                <div className="flex items-center gap-2">
                    {item.reducedPrice ? (
                        <>
                            <p className="text-gray-500 line-through">€ {item.price.toFixed(2)}</p>
                            <p className="text-green-600 font-semibold">€ {item.reducedPrice.toFixed(2)}</p>
                        </>
                    ) : (
                        <p className="text-gray-500 font-semibold">€ {item.price.toFixed(2)}</p>
                    )}
                </div>
            </div>

            <div className="flex items-center gap-4">
                <p className="font-semibold">€ {(item.reducedPrice ?? item.price).toFixed(2)}</p>
                <button
                    className="text-red-500 hover:text-red-700 font-bold"
                    onClick={() => onRemove()}
                >
                    Remove
                </button>
            </div>
        </div>
    );
}