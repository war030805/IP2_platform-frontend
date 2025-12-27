import type {CosmeticItem} from "@/model/cosmeticItem.ts";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {
    getCosmetics,
    getEquippedCosmetic,
    getUserCosmetics,
    patchEquipCosmetic, patchUnequipCosmetic,
    postCosmeticPurchase
} from "@/services/cosmeticService.ts";
import {toast} from "sonner";
import type {EquippedCosmeticItem} from "@/model/equippedCosmeticItem.ts";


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
            await queryClient.invalidateQueries({queryKey: ["userCosmetics"]});
        },
         onError: () => {
                 toast.error("Something went wrong");

         }
     });
}

export function useUserCosmetics() {
    const {isLoading, isError, data} = useQuery<CosmeticItem[]>({
        queryKey:["userCosmetics"],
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
            await queryClient.invalidateQueries({queryKey: ["userCosmetics"]});
            await queryClient.invalidateQueries({queryKey: ["equipped-cosmetics"]});
        },
        onError: () => {
            toast.error("Something went wrong");

        }
    });
}

export function useUnequipCosmetics() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (cosmeticId: string) => patchUnequipCosmetic(cosmeticId),
        onSuccess: async () => {
            await queryClient.invalidateQueries({queryKey: ["users"]});
            await queryClient.invalidateQueries({queryKey: ["userCosmetics"]});
            await queryClient.invalidateQueries({queryKey: ["equipped-cosmetics"]});
        },
        onError: () => {
            toast.error("Something went wrong");

        }
    });
}


export function useEquippedCosmetics(userId: string, enabled: boolean = true) {
    const {isLoading, isError, data} = useQuery<EquippedCosmeticItem[]>({
        queryKey: ["equipped-cosmetics", userId],
        queryFn: () => getEquippedCosmetic(userId),
        enabled: enabled && !!userId && userId !== ""
    })

    return {
        isLoading,
        isError,
        data
    }
}