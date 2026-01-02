import {useSearchParams} from "react-router";
import {Library} from "@/components/library/Library.tsx";
import {PurchaseLibrary} from "@/components/library/PurchaseLibrary.tsx";
import {useAuth} from "@/hooks/auth/useAuth.ts";
import {NoGamesOverlay} from "@/components/library/NoGamesOverlay.tsx";
import {useShowHasNoGamesOverlay} from "@/hooks/useShowHasNoGamesOverlay.ts";

export function LibraryPage(){
    const {redirectUnauthenticated} = useAuth();
    const [searchParams] = useSearchParams();
    const orderId = searchParams.get("orderId");

    redirectUnauthenticated()

    const {showHasNoGamesOverlay, setHasClosedNoGamesOverlay, setHasNoGames} = useShowHasNoGamesOverlay()

    if (orderId==null) {
        return (
            <>
                <Library
                    success={true}
                    showOverlay={false}
                    setClosed={() => {}}
                    setHasGames={(hasGames) => setHasNoGames(!hasGames)}
                />
                {showHasNoGamesOverlay && (
                    <NoGamesOverlay
                        onClose={() => setHasClosedNoGamesOverlay(true)}
                    />
                )}
            </>
        )
    } else {
        return (
            <PurchaseLibrary
                orderId={orderId}
            />
        )
    }
}