import {useEffect, useRef, useState} from "react";
import {Library} from "@/components/library/Library.tsx";
import {useIsPurchaseCompleted} from "@/hooks/purchase/usePurchase.ts";
import {Error} from "@/components/shared/Error.tsx";
import {useQueryClient} from "@tanstack/react-query";
import {LoadingOverlay} from "@/components/shared/LoadingOverlay.tsx";

interface PurchaseLibraryProps {
    orderId: string
}
export function PurchaseLibrary({orderId}: PurchaseLibraryProps) {
    const completedPurchase = useRef(false);
    const [closed, setClosed] = useState(false);

    const {isLoading, isError, isCompleted} = useIsPurchaseCompleted(orderId);

    const queryClient = useQueryClient()

    useEffect(() => {
        if (isCompleted && !completedPurchase.current) {
            completedPurchase.current = true;
            queryClient.invalidateQueries({ queryKey: ["owned-games"] })
        }
    }, [isCompleted, queryClient]);



    if (isError) {
        return <Error name={"loading error"}/>
    }


    const showOverlay = orderId !== null && !closed;
    const success = orderId !== null;


    return (
        <>
            {(isLoading || !isCompleted) && <LoadingOverlay title="Purchasing" message={"Please wait while we confirm your payment.\n" +
                "                        Don&apos;t close this window."}/>}
            <Library
                showOverlay={showOverlay && (isCompleted?? false) && !isLoading}
                setClosed={setClosed}
                success={success}
            />
        </>
    )
}