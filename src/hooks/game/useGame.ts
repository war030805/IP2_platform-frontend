import {useQuery} from "@tanstack/react-query";
import type {Game, UserFavorite} from "@/model/game.ts";
import {getFavoritesFromUser, getGames} from "@/services/gameService.ts";

export function useGames(){
    const {isLoading, isError, data: games} = useQuery<Game[]>({
        queryKey:["games"],
        queryFn: () => getGames(),
    });

    return {
        isLoading,
        isError,
        games,
    }
}

export function useFavorites() {

    // GET favorites
    const { data: favorites = [] } = useQuery({
        queryKey: ["favorites"],
        queryFn: getFavoritesFromUser,
    });

    // // POST favorites
    // const addMutation = useMutation({
    //     mutationFn: (gameId: string) => addFavorite(gameId),
    //     onSuccess: () => queryClient.invalidateQueries({ queryKey: ["favorites"] })
    // });
    //
    // const removeMutation = useMutation({
    //     mutationFn: (gameId: string) => removeFavorite(gameId),
    //     onSuccess: () => queryClient.invalidateQueries({ queryKey: ["favorites"] })
    // });

    function isFavorite(gameId: string) {
        for (const fav of favorites) {
            if (fav.gameId.id === gameId) {
                return true;
            }
        }
        return false;
    }

    // function toggleFavorite(gameId: string) {
    //     if (isFavorite(gameId)) {
    //         removeMutation.mutate(gameId);
    //     } else {
    //         addMutation.mutate(gameId);
    //     }
    // }

    return {
        favorites,
        isFavorite,
        // toggleFavorite
    };
}