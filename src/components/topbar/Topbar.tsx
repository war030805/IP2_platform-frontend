import {CircleUser, Coins, Gamepad2, LogOut,} from "lucide-react";
import {Cart} from "@/components/store/cart/Cart.tsx";
import {useCart} from "@/context/useCart.ts";
import {useAuth} from "@/hooks/auth/useAuth.ts";
import {useUser} from "@/hooks/user/useUser.ts";


export function Topbar() {
    const {isAuthenticated, login, logout} = useAuth()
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

                { isAuthenticated ? (
                    <div className="flex gap-4 items-center">
                        <button className="flex items-center py-1 px-2 rounded-lg gap-2 text-yellow-400 bg-yellow-900/40 border-1 border-yellow-700">
                            <Coins size={18} /> {user?.totalPoints}
                        </button>

                        <div className="relative">
                            <Cart />
                            {cart.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                        {cart.length}
                        </span>
                            )}
                        </div>

                        <div
                            onClick={() => logout()}
                            className="cursor-pointer hover:opacity-50 transition duration-400">
                            <LogOut />
                        </div>
                    </div>
                ) : (
                    <button
                        onClick={() => login()}
                        className="flex items-center gap-2 py-1 px-2 rounded-lg text-slate-700 font-bold bg-white cursor-pointer hover:scale-95 transition duration-500">
                        <CircleUser size={18} />
                        Log in
                    </button>
                )

                }

            </div>
        </header>
    );
}