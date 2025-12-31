
import {useSearchParams} from "react-router";
import {Library} from "@/components/library/Library.tsx";
import {PurchaseLibrary} from "@/components/library/PurchaseLibrary.tsx";
import {useAuth} from "@/hooks/auth/useAuth.ts";

export function LibraryPage(){
    const {redirectUnauthenticated} = useAuth();
    const [searchParams] = useSearchParams();
    const orderId = searchParams.get("orderId");

    redirectUnauthenticated()

    if (orderId==null) {
        return (
            <Library
                success={true}
                showOverlay={false}
                setClosed={() => {}}
            />
        )
    } else {
        return (
            <PurchaseLibrary
                orderId={orderId}
            />
        )
    }
}