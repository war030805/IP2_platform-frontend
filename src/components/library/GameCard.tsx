import {Clock, Star, Trophy} from "lucide-react";
import {useNavigate} from "react-router";
import {useUserAchievements} from "@/hooks/user/useUserAchievement.ts";
import {Error} from "@/components/shared/Error.tsx";
import {Loading} from "@/components/shared/Loading.tsx";

interface GameCardProps{
    gameId: string
    rating: string
    name: string
    imageUrl: string
    genre: string
    percentageComplete: string
    hoursPlayed: string
    lastPlayed: string
}

export function GameCard({gameId, rating,imageUrl,  name, genre, percentageComplete, hoursPlayed, lastPlayed}: GameCardProps) {

    const {isLoading, isError, userAchievements} = useUserAchievements(gameId)


    const navigate = useNavigate()

    if (isError) {
        return (<Error name={"Achievements not found"}/>)
    }

    if (isLoading) {
        return (<Loading name={"loading"}/>)
    }


    const completedAchievements = userAchievements?.filter((achievement) => achievement.unlockedAt!=null).length;


    return(
        <div
            className="relative bg-[var(--card)] border-1 border-slate-700 rounded-lg cursor-pointer hover:scale-101 hover:border-purple-900 transition"
            onClick={() => navigate(`/game-detail?id=${gameId}`)}
        >
            <span className="absolute flex items-center gap-1 bg-[rgb(0,0,0,0.5)] p-1 text-xs font-bold rounded-sm right-2 top-2"><Star size={16}/> {rating}</span>
            <img className="img img-fluid rounded-t-lg max-h-[10em]  w-100 object-cover" src={imageUrl} alt=""/>
            <div className="mt-6 p-6">
                <p className="text-lg font-bold">{name}</p>
                <div className="flex gap-2 mt-2">
                    <div className="flex items-center justify-center border-1 border-purple-700 px-1 py-[0.1em] rounded-sm text-xs text-purple-400 font-bold">
                        {genre}
                    </div>
                    <div className="flex items-center justify-center border-1 border-green-700 px-1 rounded-sm text-xs text-green-400 font-bold">
                        {percentageComplete}% Complete
                    </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                    <div className="flex text-gray-400 gap-1 items-center">
                        <Clock size={16}/>
                        <p className="text-sm">{hoursPlayed}h</p>
                    </div>
                    <div className="flex text-gray-400 gap-1 items-center">
                        <Trophy size={16}/>
                        <p className="text-sm">{completedAchievements}/{userAchievements?.length}</p>
                    </div>
                </div>
                <p className="mt-4 text-gray-400 text-xs">Last played: {lastPlayed}</p>
            </div>
        </div>
    )
}