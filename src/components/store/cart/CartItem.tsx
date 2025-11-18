import type {Game} from "@/model/game.ts";

interface CartItemProps{
    item: Game;
}

export function CartItem({item}: CartItemProps){
    return (
        <div className="flex justify-between items-center">
            <div>
                <p className="font-semibold">{item.title}</p>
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
            <p className="font-semibold">€ {(item.reducedPrice ?? item.price).toFixed(2)}</p>
        </div>
    );
}