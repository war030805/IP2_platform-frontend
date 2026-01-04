import {type QueryClient, useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {type Lobby, type LobbyPrivacySetter} from "@/model/lobby.ts";
import {
    addBot,
    createLobby,
    getAllLobbiesByGameId,
    getLobbyById,
    isPartOfLobby,
    isPlayerPartOfLobby,
    joinLobby,
    leaveLobby,
    removeBot,
    setLobbyPrivacy
} from "@/services/lobbyService.ts";
import {useNavigate} from "react-router";
import {useGetOwnedGame} from "@/hooks/ownedGames/useLibrary.ts";
import {useState} from "react";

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

export function useJoinLobby(lobby: Lobby | undefined) {
    const queryClient = useQueryClient()

    const navigate = useNavigate();

    const {isPartOfLobbyIsLoading, isPartOfLobbyIsError, lobbies} = useIsPartOfALobby();

    const {isLoadingOwnedGame, hasGame} = useGetOwnedGame(lobby? lobby.gameId : "",1)

    const [isOpenIsPartOfLobby, setIsOpenPartOfLobby] = useState(false)
    const [isOpenDoesNotOwnGame, setIsOpenDoesNotOwnGame] = useState(false)

    const isPartOfALobby= lobbies?.length!==0



    const {mutate: joinMutate, isPending, isError, error} = useMutation({
        mutationFn: (lobbyId: string) => joinLobby(lobbyId),
        onSuccess: (data) => {
            resetLobbyKeys(queryClient,data)
            navigate(`/lobby/${data.id}`)
        },
    });

    const lobbyId= lobby?.id?? ""
    function join() {
        if (!hasGame) {
            setIsOpenDoesNotOwnGame(true);
            return;
        }

        if (isPartOfALobby) {
            setIsOpenPartOfLobby(true);
            return;
        }
        joinMutate(lobbyId)
    }



    const {isError: isErrorLeave, isPending: isLoadingLeave, leaveLobbyMutate}= useLeaveLobby(false, () => {
        join()
    })

    return {
        joinMutate,
        isPending: isPending,
        isError: isPartOfLobbyIsError || isError || isErrorLeave,
        error,
        lobbiesIsPartOf: lobbies,
        isPartOfALobby,
        isJoinLobbyLoading: isPartOfLobbyIsLoading || isLoadingOwnedGame || isLoadingLeave,
        hasGame,
        isOpenIsPartOfLobby,
        leaveLobby: leaveLobbyMutate,
        joinLobby: join,
        setIsOpenPartOfLobby,
        setIsOpenDoesNotOwnGame,
        isOpenDoesNotOwnGame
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
            resetLobbyKeys(queryClient,data.data)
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
            resetLobbyKeys(queryClient,data.data)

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
            resetLobbyKeys(queryClient,data.data)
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
            resetLobbyKeys(queryClient,data.data)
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
            resetLobbyKeys(queryClient,data.data)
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

export function useIsPartOfLobby(lobbyId: string) {
    const {isLoading, isError, data: is} = useQuery<boolean>({
        queryKey:["isPartOfLobby", lobbyId],
        queryFn: () => isPartOfLobby(lobbyId),
        refetchInterval: 60000
    });

    return {
        isPartOfLobbyIsLoading: isLoading,
        isPartOfLobbyIsError: isError,
        isPartOfLobby:is
    };
}



export function resetLobbyKeys(queryClient: QueryClient, lobby: Lobby) {
    queryClient.invalidateQueries(
        {queryKey: ["lobby", lobby.gameId]}
    )
    queryClient.invalidateQueries(
        {queryKey: ["lobby", lobby.id]}
    )

    queryClient.invalidateQueries({
        queryKey: ["isPartOfLobby"],
    })

    queryClient.invalidateQueries({
        queryKey: ["isPartOfLobby", lobby.id],
    })
}