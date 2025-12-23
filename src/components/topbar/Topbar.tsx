import {Coins, Gamepad2,} from "lucide-react";
import {Button} from "@/components/ui/button.tsx";
import {Cart} from "@/components/store/cart/Cart.tsx";
import {useCart} from "@/context/useCart.ts";
import {useAuth} from "@/hooks/auth/useAuth.ts";
import {useUser} from "@/hooks/user/useUser.ts";


export function Topbar() {
    const { cart } = useCart();
    const {userId} = useAuth()
    const { user } = useUser(userId!);

    return (
        <header className="h-[4em] bg-[var(--sidebar)] border-b border-sidebar-border flex items-center justify-between p-4">
            <div className="flex items-center">
                <Gamepad2 size={32} className="text-[#983ee5] mr-1 " />
                <div className="text-sm">GameVerse</div>
            </div>

            <div className="flex items-center gap-4 relative">
                <Button className="bg-[#1f1f1f] text-[#f0b100] border-1 border-[#a87e0a]">
                    <Coins /> {user?.totalPoints}
                </Button>

                <div className="relative">
                    <Cart />
                    {cart.length > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                        {cart.length}
                        </span>
                    )}
                </div>
            </div>
        </header>
    );
}