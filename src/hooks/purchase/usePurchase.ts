import {useQuery} from "@tanstack/react-query";
import {getIsPurchaseCompleted} from "@/services/purchaseService.ts";

export function useIsPurchaseCompleted(purchaseId: string | null){
    const {isLoading, isError, data: isCompleted} = useQuery({
        queryKey: ['purchase_completed'],
        queryFn: () => getIsPurchaseCompleted(purchaseId),
        refetchInterval: (query) => {
            const completed = query.state.data as boolean | undefined;

            if (completed) return false;

            return 1000;
        },
    })

    return {
        isLoading,
        isError,
        isCompleted
    }
}