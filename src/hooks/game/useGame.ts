import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import type {Game} from "@/model/game.ts";
import {deleteFavorite, getFavoritesFromUser, getGame, getGames, postFavorite} from "@/services/gameService.ts";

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

export function useGame(gameId: string){
    const {isLoading, isError, data: game} = useQuery<Game>({
        queryKey:["games", gameId],
        queryFn: () => getGame(gameId),
    });

    return {
        isLoading,
        isError,
        game,
    }
}

export function useFavorites() {

    // GET favorites
    const { data: favorites = [] } = useQuery({
        queryKey: ["favorites"],
        queryFn: getFavoritesFromUser,
    });


    const queryClient = useQueryClient()
    // // POST favorites
     const addMutation = useMutation({
         mutationFn: (gameId: string) => postFavorite(gameId),
         onSuccess: () => queryClient.invalidateQueries({ queryKey: ["favorites"] })
     });

    const removeMutation = useMutation({
        mutationFn: (gameId: string) => deleteFavorite(gameId),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["favorites"] })
    });

    function isFavorite(gameId: string) {
        for (const fav of favorites) {
            if (fav.gameId.id === gameId) {
                return true;
            }
        }
        return false;
    }

    function toggleFavorite(gameId: string) {
        if (isFavorite(gameId)) {
            removeMutation.mutate(gameId);
        } else {
            addMutation.mutate(gameId);
        }
    }

    return {
        favorites,
        isFavorite,
        toggleFavorite
    };
}