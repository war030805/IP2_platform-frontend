import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {type Lobby, type LobbyPrivacySetter} from "@/model/lobby.ts";
import {
    addBot,
    createLobby,
    getAllLobbiesByGameId,
    getLobbyById, isPlayerPartOfLobby,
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

    const {isPartOfLobbyIsLoading, isPartOfLobbyIsError, lobbies} = useIsPartOfALobby();

    const {mutate: join, isPending, isError, error} = useMutation({
        mutationFn: (lobbyId: string) => joinLobby(lobbyId),
        onSuccess: (data) => {
            queryClient.invalidateQueries(
                {queryKey: ["lobby", data.gameId]}
            )
            queryClient.invalidateQueries(
                {queryKey: ["lobby",data.id]}
            )
            navigate(`/lobby/${data.id}`)

            queryClient.invalidateQueries({
                queryKey: ["isPartOfLobby"],
            })
        },
    });

    return {
        join,
        isPending: isPartOfLobbyIsLoading || isPending,
        isError: isPartOfLobbyIsError || isError,
        error,
        lobbiesIsPartOf: lobbies,
        isPartOfALobby: lobbies?.length!==0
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
    const queryClient = useQueryClient()
    const navigate = useNavigate();
    const {mutate: createLobbyMutate, isPending, isError, error} = useMutation({
        mutationFn: (gameId: string) => createLobby(gameId),
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ["isPartOfLobby"],
            })
            navigate(`/lobby/${data.data.id}`)
        },
    });

    const {isPartOfLobbyIsLoading, isPartOfLobbyIsError, lobbies} = useIsPartOfALobby();

    return {
        createLobbyMutate,
        isPending: isPartOfLobbyIsLoading || isPending,
        isError: isPartOfLobbyIsError || isError,
        error,
        lobbiesIsPartOf: lobbies,
        isPartOfALobby: lobbies?.length!==0
    }
}


export function useLeaveLobby(navigateToGame: boolean= true, onSuccessExtra: (lobby: Lobby) => void= () => {}) {
    const queryClient = useQueryClient()
    const navigate = useNavigate();
    const {mutate: leaveLobbyMutate, isPending, isError, error} = useMutation({
        mutationFn: (gameId: string) => leaveLobby(gameId),
        onSuccess: (data) => {
            if (navigateToGame) {
                navigate(`/game-detail?id=${data.data.gameId}`)
            }


            queryClient.invalidateQueries(
                {queryKey: ["lobby", data.data.gameId]}
            )

            queryClient.invalidateQueries(
                {queryKey: ["lobby", data.data.id]}
            )

            queryClient.invalidateQueries({
                queryKey: ["isPartOfLobby"],
            })
            onSuccessExtra(data.data)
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
export function useIsPartOfALobby() {
    const {isLoading, isError, data: lobbies} = useQuery<Lobby[]>({
        queryKey:["isPartOfLobby"],
        queryFn: () => isPlayerPartOfLobby(),
        refetchInterval: 60000
    });

    return {
        isPartOfLobbyIsLoading: isLoading,
        isPartOfLobbyIsError: isError,
        lobbies
    };
}