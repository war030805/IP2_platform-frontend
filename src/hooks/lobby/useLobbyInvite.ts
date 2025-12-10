import {useMutation, useQueryClient} from "@tanstack/react-query";
import {useNavigate} from "react-router";
import {joinLobby} from "@/services/lobbyService.ts";

export function useLobbyInvite() {
    const queryClient = useQueryClient()

    const navigate = useNavigate();

    const {mutate: join, isPending, isError, error} = useMutation({
        mutationFn: (lobbyId: string) => joinLobby(lobbyId),
        onSuccess: () => {
        },
    });

    return {
        join,
        isPending,
        isError,
        error,
    }
}