import {useMutation} from "@tanstack/react-query";
import {startGamePost} from "@/services/gameService.ts";


export function useStartGame() {
    const {mutate: startGame, isPending, isError, error} = useMutation({
        mutationFn: (gameId:string | null) => {
            return startGamePost(gameId)
        },
        onSuccess: (url) => {
            window.open(url);
        }
    })

    return {startGame, isPending, isError, error}
}