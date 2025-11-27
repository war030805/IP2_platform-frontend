import {createContext, useContext} from "react";

interface CartContextType {
    cart: string[];
    addToCart: (gameId: string) => void;
    removeFromCart: (gameId: string) => void;
    clearCart: () => void;
}

export const CartContext = createContext<CartContextType | null>(null);


export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error("useCart must be used inside CartProvider");
    return ctx;
}