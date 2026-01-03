import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {
    getLobbyInvitesInLast10Seconds,
    getLobbyInvitesOfLobby,
    sendLobbyInvite,
    setInviteSeen
} from "@/services/lobbyService.ts";
import type {LobbyInviteSend} from "@/model/lobbyInviteSend.ts";
import type {LobbyInvite} from "@/model/lobbyInvite.ts";

export function useLobbyInvite() {
    const {mutate: sendInvite, isPending, isError, error} = useMutation({
        mutationFn: (data: LobbyInviteSend) => sendLobbyInvite(data),
    });

    return {
        invite: sendInvite,
        isPending,
        isError,
        error,
    }
}


export function useGetLobbyInvitesInLast10Seconds() {
    const {isLoading, isError, data: lobbyInvites} = useQuery<LobbyInvite[]>({
        queryKey:["lobbyInvites"],
        queryFn: () => getLobbyInvitesInLast10Seconds(),
        refetchInterval: 2000,
    });

    return {
        isLoading,
        isError,
        lobbyInvites
    }
}

export function useSetLobbySeen() {
    const queryClient = useQueryClient()


    const {mutate: setLobbySeen, isPending, isError, error} = useMutation({
        mutationFn: (inviteId: string) => setInviteSeen(inviteId),
        onSuccess: () => {
            queryClient.invalidateQueries(
                {queryKey: ["lobbyInvites"]}
            )
        }
    });

    return {
        setLobbySeen: setLobbySeen,
        isPending,
        isError,
        error,
    }
}


export function useGetLobbyInvitesOfLobby(lobbyId: string) {
    const {isLoading, isError, data: lobbyInvites} = useQuery<LobbyInvite[]>({
        queryKey:["lobbyInvites"],
        queryFn: () => getLobbyInvitesOfLobby(lobbyId),
        refetchInterval: 10000,
    });

    return {
        isLoading,
        isError,
        lobbyInvites,
        hasLobbyInvites: lobbyInvites?.length!==0
    }
}