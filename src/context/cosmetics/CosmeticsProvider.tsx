import {useEquippedCosmetics} from "@/hooks/cosmetic/useCosmetics.ts";
import {useAuth} from "@/hooks/auth/useAuth.ts";
import {CosmeticsContext} from "@/context/cosmetics/cosmeticsContext.ts";


export function CosmeticsProvider({ children }: { children: React.ReactNode }) {
    const { userId } = useAuth()
    const { data, isLoading } = useEquippedCosmetics(userId!)

    const equipped = {
        icon: data?.find(i => i.type === "ICON"),
        frame: data?.find(i => i.type === "FRAME"),
        background: data?.find(i => i.type === "BACKGROUND")
    }

    return (
        <CosmeticsContext.Provider
            value={{ equipped, isLoading }}
        >
            {children}
        </CosmeticsContext.Provider>
    )
}