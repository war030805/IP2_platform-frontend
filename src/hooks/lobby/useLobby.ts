import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import type Lobby from "@/model/lobby.ts";
import {getAllLobbiesByGameId, joinLobby} from "@/services/lobbyService.ts";
import {useNavigate} from "react-router";

export function useLobbyByGameId(gameId: string | null) {
    const {isLoading, isError, data: lobbies} = useQuery<Lobby[]>({
        queryKey:["lobby", gameId],
        queryFn: () => getAllLobbiesByGameId(gameId),
    });

    return {
        isLoading,
        isError,
        lobbies
    }
}

export function useJoinLobby() {
    const queryClient = useQueryClient()

    const navigate = useNavigate();

    const {mutate: join, isPending, isError, error} = useMutation({
        mutationFn: (lobbyId: string) => joinLobby(lobbyId),
        onSuccess: (data) => {
            queryClient.invalidateQueries(
                {queryKey: ["lobby", data.gameId]}
            )
            navigate("/lobby")
        },
    });

    return {
        join,
        isPending,
        isError,
        error,
    }
}
