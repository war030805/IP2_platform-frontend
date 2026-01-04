import {useQuery, useQueryClient} from "@tanstack/react-query";
import {getOwnedGamesByUserId, getOwnedGamesByUserIdAndGameId} from "@/services/librarySerice.ts";
import {useEffect} from "react";

export function useLibrary(
    setHasGames: (hasGames: boolean) => void= () => {}
){
    const {isLoading, isError, data: ownedGames} = useQuery({
        queryKey: ['owned-games'],
        queryFn: () => getOwnedGamesByUserId(),

    })

    const queryClient= useQueryClient();

    useEffect(() => {
        if (!isLoading && !isError) {
            const hasGames=ownedGames?.length!==0;
            setHasGames(hasGames);

            //als er iets veranderd aan de owned games dan invalidate die de andere ook
            ownedGames?.forEach(g => {
                queryClient.invalidateQueries({
                    queryKey: ["owned-games", g.gameDto.gameId],
                })
            })
        }
    }, [ownedGames, isLoading, isError, setHasGames, queryClient]);

    return {
        isLoading,
        isError,
        ownedGames
    }
}

export function useGetOwnedGame(gameId: string, retry?: number) {
    const {isLoading, isError, data: ownedGame} = useQuery({
        queryKey: ['owned-games', gameId],
        queryFn: () => getOwnedGamesByUserIdAndGameId(gameId),
        retry: retry?? 3
    })

    return {
        isLoadingOwnedGame: isLoading,
        isErrorOwnedGame: isError,
        ownedGame,
        hasGame: !isError
    }
}