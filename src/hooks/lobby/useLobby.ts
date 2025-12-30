import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {type Lobby, type LobbyPrivacySetter} from "@/model/lobby.ts";
import {
    addBot,
    createLobby,
    getAllLobbiesByGameId,
    getLobbyById,
    joinLobby,
    leaveLobby, removeBot,
    setLobbyPrivacy
} from "@/services/lobbyService.ts";
import {useNavigate} from "react-router";

export function useLobbyByGameId(gameId: string | null) {
    const {isLoading, isError, data: lobbies} = useQuery<Lobby[]>({
        queryKey:["lobby", gameId],
        queryFn: () => getAllLobbiesByGameId(gameId),
        refetchInterval: 20000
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
            navigate(`/lobby/${data.id}`)
        },
    });

    return {
        join,
        isPending,
        isError,
        error,
    }
}

export function useLobbyGetLobby(lobbyId: string) {
    const {isLoading, isError, data: lobby} = useQuery<Lobby>({
        queryKey:["lobby", lobbyId],
        queryFn: () => getLobbyById(lobbyId),
        refetchInterval: (lobby) => {
            if (!lobby) return 1000;
            return lobby.state.data?.lobbyStatus === "PLAYING" ? false : 1000;
        },
    });

    return {
        isLoading,
        isError,
        lobby
    }
}


export function useMakeLobby() {
    const navigate = useNavigate();
    const {mutate: createLobbyMutate, isPending, isError, error} = useMutation({
        mutationFn: (gameId: string) => createLobby(gameId),
        onSuccess: (data) => {
            navigate(`/lobby/${data.data.id}`)
        },
    });

    return {
        createLobbyMutate,
        isPending,
        isError,
        error,
    }
}


export function useLeaveLobby() {
    const queryClient = useQueryClient()
    const navigate = useNavigate();
    const {mutate: leaveLobbyMutate, isPending, isError, error} = useMutation({
        mutationFn: (gameId: string) => leaveLobby(gameId),
        onSuccess: (data) => {
            navigate(`/game-detail?id=${data.data.gameId}`)

            queryClient.invalidateQueries(
                {queryKey: ["lobby", data.data.gameId]}
            )

            queryClient.invalidateQueries(
                {queryKey: ["lobby", data.data.id]}
            )
        },
    });

    return {
        leaveLobbyMutate,
        isPending,
        isError,
        error,
    }
}


export function useSetLobbyPrivacy() {
    const queryClient = useQueryClient()
    const {mutate: setLobbyPrivacyMutate, isPending: isPendingSetLobbyPrivacy, isError: isErrorSetLobbyPrivacy, error} = useMutation({
        mutationFn: (lobbyPrivacySetter: LobbyPrivacySetter) => setLobbyPrivacy(lobbyPrivacySetter),
        onSuccess: (data) => {

            queryClient.invalidateQueries(
                {queryKey: ["lobby", data.data.gameId]}
            )

            queryClient.invalidateQueries(
                {queryKey: ["lobby", data.data.id]}
            )
        },
    });

    return {
        setLobbyPrivacyMutate,
        isPendingSetLobbyPrivacy,
        isErrorSetLobbyPrivacy,
        error,
    }
}

export function useAddBot() {
    const queryClient = useQueryClient()
    const {mutate: addBotMutate, isPending, isError, error} = useMutation({
        mutationFn: (lobbyId: string) => addBot(lobbyId),
        onSuccess: (data) => {
            queryClient.invalidateQueries(
                {queryKey: ["lobby", data.data.gameId]}
            )
        },
    });

    return {
        addBotMutate,
        isPending,
        isError,
        error,
    }
}

export function useRemoveBot() {
    const queryClient = useQueryClient()
    const {mutate: addBotMutate, isPending, isError, error} = useMutation({
        mutationFn: (lobbyId: string) => removeBot(lobbyId),
        onSuccess: (data) => {
            queryClient.invalidateQueries(
                {queryKey: ["lobby", data.data.gameId]}
            )
        },
    });

    return {
        addBotMutate,
        isPending,
        isError,
        error,
    }
}
