import type {EquippedCosmeticItem} from "@/model/equippedCosmeticItem.ts";
import {createContext} from "react";

export type CosmeticsContextValue = {
    equipped: {
        icon?: EquippedCosmeticItem
        frame?: EquippedCosmeticItem
        background?: EquippedCosmeticItem
    }
    isLoading: boolean
}

export const CosmeticsContext =
    createContext<CosmeticsContextValue | null>(null)