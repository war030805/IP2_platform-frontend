import {useContext} from "react";
import {CosmeticsContext} from "@/context/cosmetics/cosmeticsContext.ts";

export function useCosmeticsContext() {
    const ctx = useContext(CosmeticsContext)
    if (!ctx) {
        throw new Error("useCosmeticsContext must be used inside CosmeticsProvider")
    }
    return ctx
}