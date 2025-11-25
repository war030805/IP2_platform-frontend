import {useState, useEffect} from "react";
import { CartContext } from "./useCart";


export function CartProvider({ children }: { children: React.ReactNode }) {
    const [cart, setCart] = useState<string[]>(() => {
        const saved = localStorage.getItem("cart");
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    const addToCart = (gameId: string) => {
        setCart(prev => (prev.includes(gameId) ? prev : [...prev, gameId]));
    };

    const removeFromCart = (gameId: string) => {
        setCart(prev => prev.filter(id => id !== gameId));
    };

    const clearCart = () => setCart([]);

    return (
        <CartContext.Provider
            value={{ cart, addToCart, removeFromCart, clearCart }}
        >
            {children}
        </CartContext.Provider>
    );
}

