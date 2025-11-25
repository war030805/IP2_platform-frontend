import {useQuery} from "@tanstack/react-query";
import {getOwnedGamesByUserId} from "@/services/librarySerice.ts";

export function useLibrary(){
    const {isLoading, isError, data: ownedGames} = useQuery({
        queryKey: ['owned-games'],
        queryFn: () => getOwnedGamesByUserId(),

    })

    return {
        isLoading,
        isError,
        ownedGames
    }
}
