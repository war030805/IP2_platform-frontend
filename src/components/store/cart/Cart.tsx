import { useState } from "react";
import { Button } from "@/components/ui/button.tsx";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet.tsx";
import {Loader2, ShoppingCart} from "lucide-react";
import { Separator } from "@radix-ui/react-separator";
import type { Game } from "@/model/game.ts";
import { CartItem } from "@/components/store/cart/CartItem.tsx";
import { CartSummary } from "@/components/store/cart/CartSummary.tsx";
import { ConfirmDialog } from "@/components/store/cart/ConfirmDialog.tsx";
import { useGames } from "@/hooks/game/useGame.ts";
import {useCart} from "@/context/useCart.ts";
import {useCompletePurchase} from "@/hooks/game/useShop.ts";

export function Cart() {
    const [open, setOpen] = useState(false);
    const [openClear, setOpenClear] = useState(false);
    const [openComplete, setOpenComplete] = useState(false);

    const { cart, removeFromCart, clearCart } = useCart();
    const { games } = useGames();

    const cartItems: Game[] = games?.filter(game => cart.includes(game.gameId)) ?? [];

    const subtotal = cartItems.reduce(
        (acc, item) => acc + (item.reducedPrice ?? item.price),
        0
    );

    const mutation = useCompletePurchase();

    return (
        <>
            <Button onClick={() => setOpen(true)} className="bg-white text-black font-bold cursor-pointer hover:bg-white hover:scale-95 transition duration-500">
                <ShoppingCart/>
                Shopping Cart
            </Button>

            <Sheet open={open} onOpenChange={setOpen}>
                <SheetContent side="right" className="w-[400px] p-6 flex flex-col">
                    <SheetHeader>
                        <div className="flex items-center gap-4">
                            <SheetTitle>Shopping Cart</SheetTitle>
                            <SheetDescription>
                                {cartItems.length} {cartItems.length === 1 ? "item" : "items"}
                            </SheetDescription>
                        </div>
                    </SheetHeader>

                    <div className="flex-1 mt-4 overflow-y-auto">
                        {cartItems.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full text-gray-500 gap-4">
                                <ShoppingCart size={64} />
                                <p className="text-lg font-semibold">Your cart is empty</p>
                                <p className="text-center">Add some games from the store!</p>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4">
                                {cartItems.map(game => (
                                    <CartItem
                                        item={game}
                                        onRemove={() => removeFromCart(game.gameId)}
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    {cartItems.length > 0 && (
                        <>
                            <Separator className="my-4" />
                            <CartSummary subtotal={subtotal} />

                            <SheetFooter className="mt-6 flex flex-col gap-3">
                                <ConfirmDialog
                                    open={openComplete}
                                    setOpen={setOpenComplete}
                                    title="Complete Purchase"
                                    description="Are you sure you want to complete the purchase? This action cannot be undone."
                                    onConfirm={() => {
                                        if (cart.length === 0) return;

                                        mutation.mutate(cart, {
                                            onSuccess: (paymentResponse) => {
                                                window.location.href = paymentResponse.url;

                                                clearCart();
                                            },
                                            onError: (err) => {
                                                console.error("Failed to complete purchase:", err);
                                            },
                                        });
                                    }}
                                    trigger={
                                        <Button
                                            className="flex items-center justify-center gap-2 text-white hover:bg-white hover:text-primary border border-green-600 transition-colors"
                                            disabled={mutation.isPending}
                                        >
                                            {mutation.isPending ? (
                                                <Loader2 className="animate-spin h-5 w-5" />
                                            ) : (
                                                <ShoppingCart />
                                            )}
                                            Complete Purchase
                                        </Button>
                                    }
                                />
                                <ConfirmDialog
                                    open={openClear}
                                    setOpen={setOpenClear}
                                    title="Clear Cart"
                                    description="Are you sure you want to remove all items from your cart?"
                                    onConfirm={clearCart}
                                    trigger={<Button variant="outline">Clear Cart</Button>}
                                />
                            </SheetFooter>
                        </>
                    )}
                </SheetContent>
            </Sheet>
        </>
    );
}
