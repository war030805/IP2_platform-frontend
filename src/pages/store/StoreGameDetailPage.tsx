import {AiFillStar, AiOutlineStar} from "react-icons/ai";
import formatPrice from "@/util/formatprice.ts";
import {ArrowLeft, ShoppingCart} from "lucide-react";
import {useNavigate, useParams} from "react-router";
import {useGame} from "@/hooks/game/useGame.ts";
import {LoadingOverlay} from "@/components/shared/LoadingOverlay.tsx";
import {Error} from "@/components/shared/Error.tsx";
import {cn} from "@/lib/utils.ts";
import {useLibrary} from "@/hooks/ownedGames/useLibrary.ts";
import {useCart} from "@/context/useCart.ts";
import {useAuth} from "@/hooks/auth/useAuth.ts";

export function StoreGameDetailPage() {
    const {isAuthenticated} = useAuth()
    const {gameId} = useParams<{ gameId: string }>();
    const {isLoading, isError, game} = useGame(gameId!);
    const {ownedGames} = useLibrary();

    const {addToCart, cart} = useCart();
    const inCart = cart.includes(gameId!);

    const navigate = useNavigate();

    if (isLoading) return <LoadingOverlay message={"Loading game"}/>
    if (!gameId || isError || !game) return <Error name="Cannot load game"/>

    const owned = ownedGames?.some(ownedGame => ownedGame.gameDto.gameId === game.gameId) ?? false;


    return (
        <div>

            <div
                onClick={() => navigate("/store")}
                className="flex items-center gap-2 text-sm font-bold text-slate-400 cursor-pointer">
                <ArrowLeft />
                Go Back To store
            </div>
            <div className="mt-8 h-150 rounded-xl border-1 border-slate-400/40">
                <img className="rounded-xl w-full h-full object-cover" src={game.image} alt="Game banner"/>
            </div>
            <h1 className="mt-8 text-[2em] font-bold">{game.name}</h1>
            <p className="text-sm text-gray-500">{game.description}</p>

            <div className="mt-6 flex items-center gap-4">
                <div className="flex">
                    {Array.from({length: 5}).map((_, i) => (
                        <span key={i} className="text-yellow-400">
                                {i < game.rating ? <AiFillStar size={24}/> :
                                    <AiOutlineStar className="text-gray-500" size={24}/>}
                            </span>
                    ))}
                </div>
                <p className="text-lg text-gray-400">4/5</p>
                <div className={
                    cn("py-1 px-4 font-bold text-sm rounded-full border-1",
                        game.status == 'AVAILABLE' ? "text-green-400 bg-green-600/10 border-green-400" :
                            game.status == 'COMING_SOON' ? "text-blue-400 bg-blue-600/10 border-blue-400" :
                                "text-gray-400 bg-gray-600/10 border-gray-400")}>
                    {game.status}
                </div>
            </div>

            <div className="mt-6 flex gap-2">
                {game.genres.map((genre) => (
                    <div
                        className="py-2 px-4 rounded-lg text-sm text-slate-200 bg-slate-600/20 border-1 border-slate-600/80">
                        {genre}
                    </div>
                ))
                }

            </div>

            <div className="mt-6 rounded-lg border-1 border-slate-500/40 p-6 bg-slate-900/60">
                <p className="mb-4 text-lg text-gray-500">Price</p>


                {game.reducedPrice ? (
                    <div className="flex items-end gap-4">
                        <p className="text-[2em] text-green-400 font-semibold pl-1">€ {formatPrice(game.reducedPrice)}</p>
                        <p className="text-gray-500 line-through">€ {formatPrice(game.price)}</p>
                    </div>
                ) : (
                    <p className="text-[2em] text-green-400 font-semibold">€ {formatPrice(game.price)}</p>
                )
                }

                { isAuthenticated && (
                    inCart ? (
                        <button
                            className="mt-4 p-4 rounded-lg bg-gray-700/80 w-full flex items-center justify-center gap-2 font-bold opacity-40 disabled">
                            ALREADY IN CART
                        </button>
                    ) : (!owned ? (
                            <button
                                onClick={() => addToCart(gameId)}
                                className="mt-4 p-4 rounded-lg bg-purple-700/80 w-full flex items-center justify-center gap-2 font-bold cursor-pointer hover:scale-99 hover:bg-purple-600/80 transition duration-500">
                                <ShoppingCart/>
                                Add To Cart
                            </button>
                        ) : (
                            <button
                                className="mt-4 p-4 rounded-lg bg-gray-700/80 w-full flex items-center justify-center gap-2 font-bold opacity-40 disabled">
                                OWNED
                            </button>
                        )

                    )

                )}
                { isAuthenticated ? (
                    <p className="mt-4 text-xs text-gray-600 text-center">One-time purchase • Instant access after payment</p>

                ) : (
                    <p className="mt-4 text-xs text-gray-600 text-center">To purchase game please login or register</p>
                )
                }
            </div>


        </div>
    )
}