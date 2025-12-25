import type {CosmeticItem} from "@/model/cosmeticItem.ts";
import {useQuery} from "@tanstack/react-query";
import {getCosmetics} from "@/services/cosmeticService.ts";


export function useCosmetics() {
    const {isLoading, isError, data} = useQuery<CosmeticItem[]>({
        queryKey:["cosmetics"],
        queryFn: () => getCosmetics()
    });

    return {
        isLoading,
        isError,
        data
    }
}