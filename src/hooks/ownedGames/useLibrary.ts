import {useQuery} from "@tanstack/react-query";
import {getOwnedGamesByUserId} from "@/services/librarySerice.ts";
import {useEffect} from "react";

export function useLibrary(
    setHasGames: (hasGames: boolean) => void= () => {}
){
    const {isLoading, isError, data: ownedGames} = useQuery({
        queryKey: ['owned-games'],
        queryFn: () => getOwnedGamesByUserId(),

    })

    useEffect(() => {
        if (!isLoading && !isError) {
            const hasGames=ownedGames?.length!==0;
            setHasGames(hasGames);
        }
    }, [ownedGames, isLoading, isError, setHasGames]);

    return {
        isLoading,
        isError,
        ownedGames
    }
}
