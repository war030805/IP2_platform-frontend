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
import {useStatistics} from "@/hooks/statistics/useStatistics.ts";


export function GameDetailPage() {
    const {isAuthenticated, redirectUnauthenticated} = useAuth();
    const navigate = useNavigate()
    const [searchParams] = useSearchParams();
    const {ownedGames} = useLibrary();


    const gameId = searchParams.get("id")
    const game = ownedGames?.filter(g => g.gameDto.gameId === gameId)[0];


    const {lobbies, isError: isErrorLobby, isLoading: isLoadingLobbies} = useLobbyByGameId(gameId)

    const {isError: isErrorAchievements, achievements, isLoading} = useAchievements(gameId);

    const gameIdSafe = gameId ?? "";
    const {isError: isErrorStatistics, isLoading: isLoadingStatistics, statistics} = useStatistics(gameIdSafe)

    const {
        isError: isErrorUserAchievements,
        userAchievements,
        isLoading: isLoadingUserAchievements
    } = useUserAchievements(gameId);
    const displayedUserAchievements = userAchievements ?? [];

    const completedAchievements = userAchievements?.filter((achievement) => achievement.unlockedAt != null).length ?? 0;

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
        isErrorUserAchievements || achievements == undefined || isErrorLeave || isErrorStatistics) {
        return (
            <Error name={"Could not load achievements"}/>
        )
    }

    if (isLoading || isLoadingLobbies || isLoadingUserAchievements || isPending || isLoadingLeave || isLoadingStatistics) {
        return (<Loading name="Loading..."/>)
    }



    const total = (statistics?.totalWins ?? 0) + (statistics?.totalLosses ?? 0) + (statistics?.totalDraws ?? 0);
    const winsPercent = total > 0 ? ((statistics?.totalWins ?? 0) / total) * 100 : 0;
    const lossesPercent = total > 0 ? ((statistics?.totalLosses ?? 0) / total) * 100 : 0;
    const drawsPercent = total > 0 ? ((statistics?.totalDraws ?? 0) / total) * 100 : 0;

    const totalAchievements = achievements?.length ?? 0;
    const completionPercentage = totalAchievements > 0
        ? (completedAchievements / totalAchievements) * 100
        : 0;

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
                            {game.gameDto.genres}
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

            <div className="mt-10 grid grid-cols-5 gap-5 items-stretch">
                <div className="flex flex-col p-6 bg-[var(--card)] border-1 border-slate-700 rounded-sm min-h-[160px]">
                    <div className="flex gap-4 items-center mb-2">
                        <Clock size={16} className="text-blue-400"/>
                        <p className="text-sm text-gray-400">Hours Played</p>
                    </div>
                    <div className="flex-1 flex items-center">
                        <p className="text-2xl font-semibold">{statistics?.totalHoursPlayed.toFixed(2) ?? 0.00}</p>
                    </div>
                </div>

                <div className="flex flex-col p-6 bg-[var(--card)] border-1 border-slate-700 rounded-sm min-h-[160px]">
                    <div className="flex gap-4 items-center mb-2">
                        <Trophy size={16} className="text-yellow-400"/>
                        <p className="text-sm text-gray-400">Achievements</p>
                    </div>
                    <div className="flex-1 flex items-center">
                        <p className="text-2xl font-semibold">{`${completedAchievements}/${achievements?.length}`}</p>
                    </div>
                </div>

                <div className="flex flex-col p-6 bg-[var(--card)] border-1 border-slate-700 rounded-sm min-h-[160px]">
                    <div className="flex gap-4 items-center mb-2">
                        <Star size={16} className="text-purple-400"/>
                        <p className="text-sm text-gray-400">Completion</p>
                    </div>
                    <div className="flex-1 flex items-center">
                        <p className="text-2xl font-semibold">{completionPercentage.toFixed(1)}%</p>
                    </div>
                </div>

                <div className="flex flex-col p-6 bg-[var(--card)] border-1 border-slate-700 rounded-sm min-h-[160px]">
                    <div className="flex gap-4 items-center mb-2">
                        <Play size={16} className="text-green-400"/>
                        <p className="text-sm text-gray-400">Last Played</p>
                    </div>
                    <div className="flex-1 flex items-center">
                        <p className="text-lg font-semibold">
                            {statistics?.lastPlayed
                                ? new Date(statistics.lastPlayed).toLocaleDateString('nl-BE')
                                : "Never"}
                        </p>
                    </div>
                </div>

                <div className="flex flex-col p-6 bg-[var(--card)] border-1 border-slate-700 rounded-sm min-h-[160px]">
                    <div className="flex gap-2 items-center justify-center mb-2">
                        <Star size={16} className="text-purple-400"/>
                        <p className="text-sm text-gray-400 whitespace-nowrap">Win/Loss/Draw</p>
                    </div>

                    {statistics ? (
                        <div className="flex-1 flex flex-col items-center justify-center">
                            <div className="w-[85px] h-[85px]">
                                <svg width="100%" height="100%" viewBox="0 0 40 40" className="transform -rotate-90 overflow-visible">
                                    <circle cx="20" cy="20" r="15.915" fill="transparent" stroke="#1e293b" strokeWidth="4" />
                                    <circle cx="20" cy="20" r="15.915" fill="transparent" stroke="#3b82f6" strokeWidth="4" strokeDasharray={`${winsPercent} 100`} strokeDashoffset="0" pathLength="100" strokeLinecap="butt" />
                                    <circle cx="20" cy="20" r="15.915" fill="transparent" stroke="#ef4444" strokeWidth="4" strokeDasharray={`${lossesPercent} 100`} strokeDashoffset={-winsPercent} pathLength="100" strokeLinecap="butt" />
                                    <circle cx="20" cy="20" r="15.915" fill="transparent" stroke="#facc15" strokeWidth="4" strokeDasharray={`${drawsPercent} 100`} strokeDashoffset={-(winsPercent + lossesPercent)} pathLength="100" strokeLinecap="butt" />
                                    <text x="20" y="21.5" textAnchor="middle" fontSize="4" fontWeight="bold" className="transform rotate-90 origin-[20px_20px]">
                                        <tspan fill="#3b82f6">{statistics.totalWins}W</tspan>
                                        <tspan fill="#94a3b8"> / </tspan>
                                        <tspan fill="#ef4444">{statistics.totalLosses}L</tspan>
                                        <tspan fill="#94a3b8"> / </tspan>
                                        <tspan fill="#facc15">{statistics.totalDraws}D</tspan>
                                    </text>
                                </svg>
                            </div>
                            <p className="mt-1 text-[10px] text-gray-500 font-medium uppercase tracking-wider">Total: {total}</p>
                        </div>
                    ) : (
                        <div className="flex-1 flex items-center justify-center text-sm text-gray-400">Loading...</div>
                    )}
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