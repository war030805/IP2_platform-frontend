import {useMutation} from "@tanstack/react-query";
import {startGamePost} from "@/services/gameService.ts";


export function useStartGame() {
    const {mutate: startGame, isPending, isError, error} = useMutation({
        mutationFn: (lobbyId:string | null) => {
            return startGamePost(lobbyId)
        },
        // onSuccess: (url) => {
        //     window.open(url);
        // }
    })

    return {startGame, isPending, isError, error}
}