import {useParams} from "react-router";
import {useIsPartOfLobby, useLeaveLobby, useLobbyGetLobby, useSetLobbyPrivacy} from "@/hooks/lobby/useLobby.ts";
import {useState} from "react";
import {useStartGame} from "@/hooks/game/useStartGame.ts";
import {useGame} from "@/hooks/game/useGame.ts";
import {MainLobbyPage} from "@/components/lobby/mainLobbypage/MainLobbyPage.tsx";
import {LobbyChatPanel} from "@/components/lobby/LobbyChatPanel.tsx";
import {useAuth} from "@/hooks/auth/useAuth.ts";
import {Error} from "@/components/shared/Error.tsx";
import {useLobbyWatcher} from "@/hooks/lobby/useLobbyWatcher.ts";
import {GameLinkOverlay} from "@/components/lobby/overlay/GameLinkOverlay.tsx";
import {Loading} from "@/components/shared/Loading.tsx";
import {IsNotPartOfLobby} from "@/components/lobby/IsNotPartOfLobby.tsx";

export function LobbyPage() {
    const {isAuthenticated, redirectUnauthenticated} = useAuth()

    const {lobbyId} = useParams();
    const {isError: isErrorLobby, lobby, isLoading:isLoadingLobby} = useLobbyGetLobby(lobbyId? lobbyId : "");

    const {isLoading: isLoadingGame, isError: isErrorGame, game} = useGame(lobby?.gameId? lobby.gameId : "");

    const {isPartOfLobby, isPartOfLobbyIsLoading, isPartOfLobbyIsError} = useIsPartOfLobby(lobbyId?? "")

    const {startGame, isError: isErrorStartGame, isPending: isPendingStartGame}=useStartGame()

    const {leaveLobbyMutate, isPending: isPendingLeaveLobby, isError: isErrorLeaveLobby} = useLeaveLobby()

    const {isPendingSetLobbyPrivacy, isErrorSetLobbyPrivacy, setLobbyPrivacyMutate} = useSetLobbyPrivacy()


    const [openGameLinkOverlay, setOpenGameLinkOverlay] = useState(false);

    useLobbyWatcher(lobby, () => setOpenGameLinkOverlay(true))

    

    if (isLoadingLobby || isLoadingGame || isPartOfLobbyIsLoading) {
        return <Loading name={"loading"}/>
    }

    if(!isAuthenticated) redirectUnauthenticated();

    if (isErrorLobby || isErrorStartGame || isErrorGame || isErrorLeaveLobby || isErrorSetLobbyPrivacy || isPartOfLobbyIsError) {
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
            {isPartOfLobby && (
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
                    {openGameLinkOverlay && (
                        <GameLinkOverlay
                            gameUrl={lobby.toGameUrl}
                            onClose={() => setOpenGameLinkOverlay(false)}
                        />)
                    }
                </div>
            )}

            {!isPartOfLobby && (
                <IsNotPartOfLobby
                    lobby={lobby}
                    game={game}
                />
            )}
        </div>

    );
}

