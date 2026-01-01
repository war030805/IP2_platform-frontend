import {useParams} from "react-router";
import {useLeaveLobby, useLobbyGetLobby, useSetLobbyPrivacy} from "@/hooks/lobby/useLobby.ts";
import {Loader} from "lucide-react";
import {useEffect, useRef} from "react";
import {useStartGame} from "@/hooks/game/useStartGame.ts";
import {useGame} from "@/hooks/game/useGame.ts";
import {MainLobbyPage} from "@/components/lobby/mainLobbypage/MainLobbyPage.tsx";
import {LobbyChatPanel} from "@/components/lobby/LobbyChatPanel.tsx";
import {useAuth} from "@/hooks/auth/useAuth.ts";
import {Error} from "@/components/shared/Error.tsx";

export function LobbyPage() {
    const {isAuthenticated, redirectUnauthenticated} = useAuth()

    const {lobbyId} = useParams();
    const {isError: isErrorLobby, lobby, isLoading:isLoadingLobby} = useLobbyGetLobby(lobbyId? lobbyId : "");

    const {isLoading: isLoadingGame, isError: isErrorGame, game} = useGame(lobby?.gameId? lobby.gameId : "");

    const {startGame, isError: isErrorStartGame, isPending: isPendingStartGame}=useStartGame()

    const {leaveLobbyMutate, isPending: isPendingLeaveLobby, isError: isErrorLeaveLobby} = useLeaveLobby()

    const {isPendingSetLobbyPrivacy, isErrorSetLobbyPrivacy, setLobbyPrivacyMutate} = useSetLobbyPrivacy()

    const hasOpenedGameRef = useRef(false);

    useEffect(() => {
        if (!lobby) return;

        if (
            lobby.lobbyStatus === "PLAYING" &&
            !hasOpenedGameRef.current &&
            lobby.toGameUrl
        ) {
            hasOpenedGameRef.current = true;
            window.open(lobby.toGameUrl, "_blank");
        }
    }, [lobby]);

    if (isLoadingLobby || isLoadingGame) {
        return <Loader />;
    }

    if(!isAuthenticated) redirectUnauthenticated();

    if (isErrorLobby || isErrorStartGame || isErrorGame || isErrorLeaveLobby || isErrorSetLobbyPrivacy) {
        return <Error name={"An unexpected error occured"}/>;
    }

    if (!lobby) {
        return <Error name={"Could not load lobby"}/>;
    }

    if (!game) {
        return <Error name={"Could not find game"}/>;
    }


    function onSetLobbyPrivacy(id: string, setPrivate: boolean) {
        setLobbyPrivacyMutate({
            id: id,
            privateLobby: setPrivate
        })
    }

    return (
        <div className="relative">
            <div className="flex gap-6">
                <MainLobbyPage
                    lobby={lobby}
                    game={game}
                    startGame={startGame}
                    isPendingStartGame={isPendingStartGame}
                    isPendingLeaveLobby={isPendingLeaveLobby}
                    leaveLobby={leaveLobbyMutate}
                    setLobbyPrivacy={onSetLobbyPrivacy}
                    isPendingSetPrivacy={isPendingSetLobbyPrivacy}
                />
                <LobbyChatPanel lobby={lobby}/>
            </div>
        </div>

    );
}

