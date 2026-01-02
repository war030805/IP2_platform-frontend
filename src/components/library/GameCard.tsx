import {Clock, Star, Trophy} from "lucide-react";
import {useNavigate} from "react-router";

interface GameDto {
    gameId: string;
    name: string;
    image: string;
    rating: number;
    genres: string[];
}

interface GameStatDto {
    completion: number;
    hoursPlayed: number;
    lastPlayed: string | null;
    unlockedAchievements: number;
    totalAchievements: number;
}

interface GameCardProps {
    game: GameDto;
    stats?: GameStatDto;
}

export function GameCard({ game, stats }: GameCardProps) {
    const navigate = useNavigate()

    const formatDateOnly = (date?: string | null) => {
        if (!date) return "never";
        return new Date(date).toLocaleDateString();
    };

    return(
        <div
            className="relative bg-[var(--card)] border-1 border-slate-700 rounded-lg cursor-pointer hover:scale-101 hover:border-purple-900 transition"
            onClick={() => navigate(`/game-detail?id=${game.gameId}`)}
        >
            <span className="absolute flex items-center gap-1 bg-[rgb(0,0,0,0.5)] p-1 text-xs font-bold rounded-sm right-2 top-2"><Star size={16}/> {game.rating}</span>
            <img className="img img-fluid rounded-t-lg max-h-[10em]  w-100 object-cover" src={game.image} alt=""/>
            <div className="mt-6 p-6">
                <p className="text-lg font-bold">{game.name}</p>
                <div className="flex gap-2 mt-2">
                    <div className="flex items-center justify-center border-1 border-purple-700 px-1 py-[0.1em] rounded-sm text-xs text-purple-400 font-bold">
                        {game.genres.join(" ")}
                    </div>
                    <div className="flex items-center justify-center border-1 border-green-700 px-1 rounded-sm text-xs text-green-400 font-bold">
                        {stats?.completion ?? 0}% Complete
                    </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                    <div className="flex text-gray-400 gap-1 items-center">
                        <Clock size={16}/>
                        <p className="text-sm">{stats?.hoursPlayed ?? 0}h</p>
                    </div>
                    <div className="flex text-gray-400 gap-1 items-center">
                        <Trophy size={16}/>
                        <p className="text-sm">{stats?.unlockedAchievements ?? 0}/{stats?.totalAchievements ?? 0}</p>
                    </div>
                </div>
                <p className="mt-4 text-gray-400 text-xs">Last played: {formatDateOnly(stats?.lastPlayed)}</p>
            </div>
        </div>
    )
}