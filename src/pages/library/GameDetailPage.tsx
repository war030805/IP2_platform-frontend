import {ArrowLeft, Clock, Cross, Play, Star, Trophy, User, Users} from "lucide-react";
import {Button} from "@/components/ui/button.tsx";
import {useNavigate, useSearchParams} from "react-router";
import {useLibrary} from "@/hooks/ownedGames/useLibrary.ts";
import {useStartGame} from "@/hooks/game/useStartGame.ts";
import {UserAchievementList} from "@/components/achievement/UserAchievementList.tsx";
import {useUserAchievements} from "@/hooks/achievements/useUserAchievements.ts";


export function GameDetailPage(){
    const navigate = useNavigate()
    const [searchParams] = useSearchParams();
    const {ownedGames} = useLibrary();


    const gameId = searchParams.get("id")
    const game = ownedGames?.filter(g => g.gameDto.gameId === gameId)[0]

    const {isError: isErrorAchievements, userAchievements,isLoading} = useUserAchievements(gameId);


    const {startGame, isError, error, isPending}=useStartGame()

    if(game == undefined || isErrorAchievements || userAchievements == undefined) {
        return (
            <div>Error</div>
        )
    }

    if(isError){
        return (<div>Error: {error?.message}</div>)
    }

    if(isLoading) {
        return (<div>Loading...</div>)
    }

    return(
        <div>
            <div
                className="flex gap-1 font-bold text-sm items-center cursor-pointer"
                onClick={() => navigate("/library") }
            >
                <ArrowLeft />
                <p>Back to Library</p>
            </div>
            <div className="relative mt-7 w-full h-[25em] rounded-md overflow-hidden">
                <div className="absolute z-100 bottom-0 p-5 flex gap-3 flex-col">
                    <p className="font-bold text-md">{game.gameDto.name}</p>
                    <div className="mt-2 flex items-center gap-2">
                        <div className="flex items-center justify-center border-1 border-purple-700 px-1 py-[0.1em] rounded-sm text-xs text-purple-400 font-bold">
                            Action RPG
                        </div>
                        <div className="flex items-bottom gap-1 text-sm">
                            <Star size={16}/>
                            <p>{game.gameDto.rating}</p>
                        </div>
                    </div>
                    <Button
                        disabled={isPending || isError}
                        className="bg-green-500"
                        onClick={() => {
                            startGame(gameId)
                        }}
                    >
                        <Play/> Play Now
                    </Button>
                </div>
                <img
                    className="w-full h-full object-cover"
                    src={game.gameDto.image}
                    alt="game banner"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--background)]"></div>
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
                    <p className="mt-6 text-sm">12/50</p>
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
                    <p className="mt-6 text-sm">Today</p>
                </div>
            </div>

            <div className="mt-8 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Active Lobbies</h1>
                    <p className="text-gray-500 mt-3">Join or create a lobby to play with other</p>
                </div>
                <Button>
                    <Cross/> Create Lobby
                </Button>
            </div>

            <div className="mt-5 gap-4 flex flex-col">
                <div className="flex items-center justify-between p-5 bg-[var(--card)] border-1 border-slate-700 rounded-lg">
                    <div className="flex flex-col">
                        <h2 className="text-lg">Cyber Warriors Unite</h2>
                        <div className="flex gap-5 text-sm text-gray-500  ">
                            <div className="flex gap-1 items-center"><User size={16}/> Host: xX_ProGrammer_Xx</div>
                            <div className="flex gap-1 items-center"><Users size={16} /> 3/4 players</div>
                            <p>NA East</p>
                        </div>
                    </div>
                    <Button>
                        Join
                    </Button>
                </div>
                <div className="flex items-center justify-between p-5 bg-[var(--card)] border-1 border-slate-700 rounded-lg">
                    <div className="flex flex-col">
                        <h2 className="text-lg">Cyber Warriors Unite</h2>
                        <div className="flex gap-5 text-sm text-gray-500  ">
                            <div className="flex gap-1 items-center"><User size={16}/> Host: xX_ProGrammer_Xx</div>
                            <div className="flex gap-1 items-center"><Users size={16} /> 3/4 players</div>
                            <p>NA East</p>
                        </div>
                    </div>
                    <Button>
                        Join
                    </Button>
                </div>
                <div className="flex items-center justify-between p-5 bg-[var(--card)] border-1 border-slate-700 rounded-lg">
                    <div className="flex flex-col">
                        <h2 className="text-lg">Cyber Warriors Unite</h2>
                        <div className="flex gap-5 text-sm text-gray-500  ">
                            <div className="flex gap-1 items-center"><User size={16}/> Host: xX_ProGrammer_Xx</div>
                            <div className="flex gap-1 items-center"><Users size={16} /> 3/4 players</div>
                            <p>NA East</p>
                        </div>
                    </div>
                    <Button>
                        Join
                    </Button>
                </div>
            </div>
            <UserAchievementList achievements={userAchievements}/>
        </div>
    )
}