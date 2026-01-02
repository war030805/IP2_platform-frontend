import {PurchaseOverlay} from "@/components/store/PurchaseOverlay.tsx";
import {Clock, Play, Trophy} from "lucide-react";
import {useAllUserAchievements} from "@/hooks/user/useUserAchievement.ts";
import {useLibrary} from "@/hooks/ownedGames/useLibrary.ts";
import {Loading} from "@/components/shared/Loading.tsx";
import keycloak from "@/auth/keycloak.ts";
import {Error} from "@/components/shared/Error.tsx";
import {GameCard} from "@/components/library/GameCard.tsx";

interface LibraryProps {
    showOverlay: boolean;
    setClosed: (show: boolean) => void;
    success: boolean,
    setHasGames?: (hasGames: boolean) => void
}

export function Library({
                            success,
                            showOverlay,
                            setClosed,
                            setHasGames= () => {}
                        }: LibraryProps) {



    const {ownedGames} = useLibrary((hasGames) => setHasGames(hasGames));

    const {
        isLoadingAllAchievements,
        isErrorAllAchievements,
        userAchievements
    } = useAllUserAchievements(keycloak.tokenParsed?.sub ?? "")

    const completedAchievements = userAchievements?.filter((achievement) => achievement.unlockedAt != null).length;


    if (isLoadingAllAchievements) {
        return <Loading name={"loading"}/>
    }

    if (isErrorAllAchievements) {
        return <Error name={"error"}/>
    }

    return (
        <div>
            {showOverlay && <PurchaseOverlay success={success} onClose={() => setClosed(true)}/>}

            <h1 className="text-2xl font-bold">
                My Library
            </h1>
            <p className="mt-3 text-gray-500">
                Your collection of games
            </p>
            <div className="mt-6 flex gap-4">
                <div className="flex flex-1 gap-3 bg-[var(--card)] p-5 rounded-lg border-1 border-slate-700 ">
                    <div className="flex items-center justify-center size-[3em] rounded-lg bg-[rgb(28,57,142,0.5)]">
                        <Play size={24} className="text-blue-400 opacity-100"/>
                    </div>
                    <div>
                        <p className="text-gray-400">Total Games</p>
                        <p className="font-bold">{ownedGames?.length}</p>
                    </div>
                </div>

                <div className="flex flex-1 gap-3 bg-[var(--card)] p-5 rounded-lg border-1 border-slate-700 ">
                    <div className="flex items-center justify-center size-[3em] rounded-lg bg-[rgb(60,3,102,0.5)]">
                        <Clock size={24} className="text-purple-400 opacity-100"/>
                    </div>
                    <div>
                        <p className="text-gray-400">Hours Played</p>
                        <p className="font-bold">{ownedGames?.map(g => g.hoursPlayed).reduce((sum, h) => sum + h, 0)}</p>
                    </div>
                </div>

                <div className="flex flex-1 gap-3 bg-[var(--card)] p-5 rounded-lg border-1 border-slate-700 ">
                    <div className="flex items-center justify-center size-[3em] rounded-lg bg-[rgb(67,32,4,0.5)]">
                        <Trophy size={24} className="text-yellow-400 opacity-100"/>
                    </div>
                    <div>
                        <p className="text-gray-400">Achievements</p>
                        <p className="font-bold">{`${completedAchievements}/${userAchievements?.length}`}</p>
                    </div>
                </div>
            </div>

            <div className="mt-7 grid grid-cols-4 gap-4">
                {ownedGames?.map(ownedGame => (
                    <GameCard
                        gameId={ownedGame.gameDto.gameId}
                        rating={String(ownedGame.gameDto.rating)}
                        name={ownedGame.gameDto.name}
                        imageUrl={ownedGame.gameDto.image}
                        genre={ownedGame.gameDto.genres.join(" ")}
                        percentageComplete="48"
                        hoursPlayed={String(ownedGame.hoursPlayed)}
                        lastPlayed={ownedGame.lastPlayedTime ? ownedGame.lastPlayedTime.toISOString() : "never"}
                    />
                ))}
            </div>

            {ownedGames?.length === 0}

        </div>
    )
}