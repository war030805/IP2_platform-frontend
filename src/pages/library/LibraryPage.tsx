
import {useSearchParams} from "react-router";
import {Library} from "@/components/library/Library.tsx";
import {PurchaseLibrary} from "@/components/library/PurchaseLibrary.tsx";

export function LibraryPage(){

    const [searchParams] = useSearchParams();
    const orderId = searchParams.get("orderId");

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