import {useMutation} from "@tanstack/react-query";
import {sendLobbyInvite} from "@/services/lobbyService.ts";
import type {LobbyInviteSend} from "@/model/lobbyInviteSend.ts";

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