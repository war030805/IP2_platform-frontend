import { useMutation } from "@tanstack/react-query";
import { completePurchase } from "@/services/shopService.ts";

export function useCompletePurchase() {
    return useMutation({
        mutationFn: (gameIds: string[]) => completePurchase(gameIds),
    });
}