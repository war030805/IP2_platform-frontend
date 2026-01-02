import {ArrowLeft, Clock, Cross, Play, Star, Trophy} from "lucide-react";
import {Button} from "@/components/ui/button.tsx";
import {useNavigate, useSearchParams} from "react-router";
import {useLibrary} from "@/hooks/ownedGames/useLibrary.ts";
import {UserAchievementList} from "@/components/achievement/UserAchievementList.tsx";
import {useAchievements} from "@/hooks/achievements/useAchievements.ts";
import {LobbyList} from "@/components/lobby/LobbyList.tsx";
import {useLeaveLobby, useLobbyByGameId, useMakeLobby} from "@/hooks/lobby/useLobby.ts";
import {useUserAchievements} from "@/hooks/user/useUserAchievement.ts";
import {useAuth} from "@/hooks/auth/useAuth.ts";
import {Error} from "@/components/shared/Error.tsx";
import {Loading} from "@/components/shared/Loading.tsx";
import {IsAlreadyPartOfLobbiesDialog} from "@/components/lobby/dialog/IsAlreadyPartOfLobbiesDialog.tsx";
import {useState} from "react";


export function GameDetailPage() {
    const {isAuthenticated, redirectUnauthenticated} = useAuth();
    const navigate = useNavigate()
    const [searchParams] = useSearchParams();
    const {ownedGames} = useLibrary();

    const gameId = searchParams.get("id")
    const game = ownedGames?.filter(g => g.gameDto.gameId === gameId)[0];


    const {lobbies, isError: isErrorLobby, isLoading: isLoadingLobbies} = useLobbyByGameId(gameId)
    const {isError: isErrorAchievements, achievements, isLoading} = useAchievements(gameId);

    const {
        isError: isErrorUserAchievements,
        userAchievements,
        isLoading: isLoadingUserAchievements
    } = useUserAchievements(gameId);
    const displayedUserAchievements = userAchievements ?? [];

    const completedAchievements = userAchievements?.filter((achievement) => achievement.unlockedAt!=null).length;

    const [isOpen, setIsOpen] = useState(false)

    const {createLobbyMutate, isPending, lobbiesIsPartOf, isPartOfALobby} = useMakeLobby()

    function createOnCreateLobby() {
        if (isPartOfALobby) {
            setIsOpen(true);
            return
        }
        createLobbyMutate(gameId ?? "");
    }

    const {isError: isErrorLeave, isPending: isLoadingLeave, leaveLobbyMutate}= useLeaveLobby(false, () => {
        createLobbyMutate(gameId ?? "");
    })


    if(!isAuthenticated) redirectUnauthenticated();

    if (game == undefined || isErrorAchievements || userAchievements == undefined || isErrorLobby ||
        isErrorUserAchievements || achievements == undefined || isErrorLeave) {
        return (
            <Error name={"Could not load achievements"}/>
        )
    }

    if (isLoading || isLoadingLobbies || isLoadingUserAchievements || isPending || isLoadingLeave) {
        return (<Loading name="Loading..."/>)
    }



    return (
        <div>
            <div
                className="flex gap-1 font-bold text-sm items-center cursor-pointer"
                onClick={() => navigate("/library")}
            >
                <ArrowLeft/>
                <p>Back to Library</p>
            </div>
            <div className="relative mt-7 w-full h-[25em] rounded-md overflow-hidden">
                <div className="absolute z-100 bottom-0 p-5 flex gap-3 flex-col">
                    <p className="font-bold text-md">{game.gameDto.name}</p>
                    <div className="mt-2 flex items-center gap-2">
                        <div
                            className="flex items-center justify-center border-1 border-purple-700 px-1 py-[0.1em] rounded-sm text-xs text-purple-400 font-bold">
                            Action RPG
                        </div>
                        <div className="flex items-bottom gap-1 text-sm">
                            <Star size={16}/>
                            <p>{game.gameDto.rating}</p>
                        </div>
                    </div>
                </div>
                <img
                    className="w-full h-full object-cover"
                    src={game.gameDto.image}
                    alt="game banner"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900"></div>
            </div>

            <div className="mt-10    grid grid-cols-4 gap-5">
                <div className="flex flex-col p-6 bg-[var(--card)] border-1 border-slate-700 rounded-sm">
                    <div className="flex gap-4">
                        <Clock size={16} className="text-blue-400"/>
                        <p className="text-sm text-gray-400">Hours Played</p>
                    </div>
                    <p className="mt-6 text-sm">{game.hoursPlayed}</p>
                </div>
                <div className="flex flex-col p-6 bg-[var(--card)] border-1 border-slate-700 rounded-sm">
                    <div className="flex gap-4">
                        <Trophy size={16} className="text-yellow-400"/>
                        <p className="text-sm text-gray-400">Achievements</p>
                    </div>
                    <p className="mt-6 text-sm">{`${completedAchievements}/${userAchievements.length}`}</p>
                </div>
                <div className="flex flex-col p-6 bg-[var(--card)] border-1 border-slate-700 rounded-sm">
                    <div className="flex gap-4">
                        <Star size={16} className="text-purple-400"/>
                        <p className="text-sm text-gray-400">Completion</p>
                    </div>
                    <p className="mt-6 text-sm">42.5</p>
                </div>
                <div className="flex flex-col p-6 bg-[var(--card)] border-1 border-slate-700 rounded-sm">
                    <div className="flex gap-4">
                        <Play size={16} className="text-green-400"/>
                        <p className="text-sm text-gray-400">Last Played</p>
                    </div>
                    <p className="mt-6 text-sm">{game.lastPlayedTime? game.lastPlayedTime.toISOString() : "never"}</p>
                </div>
            </div>

            <div className="mt-8 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Active Lobbies</h1>
                    <p className="text-gray-500 mt-3">Join or create a lobby to play with other</p>
                </div>
                <Button onClick={createOnCreateLobby}>
                    <Cross/> Create Lobby
                </Button>
            </div>

            <LobbyList lobbies={lobbies}/>


            <UserAchievementList achievements={achievements?? []} userAchievement={displayedUserAchievements}/>
            <IsAlreadyPartOfLobbiesDialog
                leaveLobbies={() => {
                    setIsOpen(false);
                    lobbiesIsPartOf?.forEach((lobby) => {
                        leaveLobbyMutate(lobby.id);
                    })
                }}
                onCancel={() => setIsOpen(false)}
                setOpen={setIsOpen}
                open={isOpen}
            />
        </div>
    )
}