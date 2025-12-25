import type {CosmeticItem} from "@/model/cosmeticItem.ts";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getCosmetics, postCosmeticPurchase} from "@/services/cosmeticService.ts";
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