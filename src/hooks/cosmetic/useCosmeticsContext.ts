import {useContext} from "react";
import {CosmeticsContext} from "@/context/cosmetics/cosmeticsContext.ts";

export function useCosmeticsContext() {
    const ctx = useContext(CosmeticsContext)
    if (!ctx) {
        return null
    }
    return ctx
}