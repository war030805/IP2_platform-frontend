import type {CosmeticItem} from "@/model/cosmeticItem.ts";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getCosmetics, getUserCosmetics, patchEquipCosmetic, postCosmeticPurchase} from "@/services/cosmeticService.ts";
import {toast} from "sonner";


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

export function usePurchaseCosmetic() {
    const queryClient = useQueryClient();
     return useMutation({
        mutationFn: (cosmeticId: string) => postCosmeticPurchase(cosmeticId),
        onSuccess: async () => {
            await queryClient.invalidateQueries({queryKey: ["users"]});
            await queryClient.invalidateQueries({queryKey: ["cosmetics"]});
        },
         onError: () => {
                 toast.error("Something went wrong");

         }
     });
}

export function useUserCosmetics() {
    const {isLoading, isError, data} = useQuery<CosmeticItem[]>({
        queryKey:["cosmetics"],
        queryFn: () => getUserCosmetics()
    });

    return {
        isLoading,
        isError,
        data
    }
}

export function useEquipCosmetics() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (cosmeticId: string) => patchEquipCosmetic(cosmeticId),
        onSuccess: async () => {
            await queryClient.invalidateQueries({queryKey: ["users"]});
            await queryClient.invalidateQueries({queryKey: ["cosmetics"]});
        },
        onError: () => {
            toast.error("Something went wrong");

        }
    });
}