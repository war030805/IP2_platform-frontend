import {Clock, Play, Trophy} from "lucide-react";
import {GameCard} from "@/components/library/GameCard.tsx";

export function LibraryPage(){
    return (
        <div>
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
                        <p className="font-bold">3</p>
                    </div>
                </div>

                <div className="flex flex-1 gap-3 bg-[var(--card)] p-5 rounded-lg border-1 border-slate-700 ">
                    <div className="flex items-center justify-center size-[3em] rounded-lg bg-[rgb(60,3,102,0.5)]">
                        <Clock size={24} className="text-purple-400 opacity-100"/>
                    </div>
                    <div>
                        <p className="text-gray-400">Hours Played</p>
                        <p className="font-bold">269</p>
                    </div>
                </div>

                <div className="flex flex-1 gap-3 bg-[var(--card)] p-5 rounded-lg border-1 border-slate-700 ">
                    <div className="flex items-center justify-center size-[3em] rounded-lg bg-[rgb(67,32,4,0.5)]">
                        <Trophy size={24} className="text-yellow-400 opacity-100"/>
                    </div>
                    <div>
                        <p className="text-gray-400">Achievements</p>
                        <p className="font-bold">95/165</p>
                    </div>
                </div>
            </div>

            <div className="mt-7 grid grid-cols-4 gap-4">
                <GameCard
                    rating="4.8"
                    name="Cyber Legends"
                    imageUrl="https://eu-images.contentstack.com/v3/assets/bltabaa95ef14172c61/blt04906700859246e0/672b24c1a6e7a862c7fba77d/future-ready-cities-promo.jpg?width=1280&auto=webp&quality=80&format=jpg&disable=upscale"
                    genre="Action RPG"
                    percentageComplete="48"
                    hoursPlayed="42.5"
                    achievementMax="50"
                    achievementDone="24"
                    lastPlayed="Today"
                />
                <GameCard
                    rating="4.5"
                    name="Mystic Quest"
                    imageUrl="https://images.stockcake.com/public/b/e/9/be9d8e2c-8ed5-42f7-851e-a12211e56529_large/enchanted-forest-scene-stockcake.jpg"
                    genre="Adventure"
                    percentageComplete="72"
                    hoursPlayed="30"
                    achievementMax="30"
                    achievementDone="22"
                    lastPlayed="Yesterday"
                />
                <GameCard
                    rating="4.2"
                    name="Racing Rivals"
                    imageUrl="https://c4.wallpaperflare.com/wallpaper/193/556/883/car-neon-chevrolet-corvette-race-cars-hd-wallpaper-preview.jpg"
                    genre="Racing"
                    percentageComplete="56"
                    hoursPlayed="18"
                    achievementMax="20"
                    achievementDone="10"
                    lastPlayed="2 days ago"
                />
                <GameCard
                    rating="4.9"
                    name="Battle Arena"
                    imageUrl="https://t3.ftcdn.net/jpg/05/88/22/84/360_F_588228457_koKzaFeEinbH01aFSQeS4NjPdHnebgVY.jpg"
                    genre="Fighting"
                    percentageComplete="88"
                    hoursPlayed="55"
                    achievementMax="40"
                    achievementDone="35"
                    lastPlayed="Today"
                />
                <GameCard
                    rating="4.6"
                    name="Space Odyssey"
                    imageUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzBFidf0FuY7p9H9cOzYdn2LjMEF0LnudEhw&s"
                    genre="Sci-Fi RPG"
                    percentageComplete="65"
                    hoursPlayed="37"
                    achievementMax="60"
                    achievementDone="39"
                    lastPlayed="3 days ago"
                />
                <GameCard
                    rating="4.3"
                    name="Puzzle Master"
                    imageUrl="https://images5.alphacoders.com/372/372113.jpg"
                    genre="Puzzle"
                    percentageComplete="40"
                    hoursPlayed="12"
                    achievementMax="25"
                    achievementDone="10"
                    lastPlayed="Last week"
                />
                <GameCard
                    rating="4.7"
                    name="Fantasy World"
                    imageUrl="https://i.pinimg.com/736x/a1/41/3b/a1413be6c18e95550ac62f146436d766.jpg"
                    genre="MMORPG"
                    percentageComplete="78"
                    hoursPlayed="60"
                    achievementMax="80"
                    achievementDone="62"
                    lastPlayed="Yesterday"
                />
                <GameCard
                    rating="4.1"
                    name="Zombie Siege"
                    imageUrl="https://www.rpnation.com/gallery/57e84efcda302-post-apocalyptic-cityscape-fantasy-hd-wallpaper-1920x1080-9394wwwpinterestcom-jpg.15746/full"
                    genre="Survival Horror"
                    percentageComplete="35"
                    hoursPlayed="25"
                    achievementMax="30"
                    achievementDone="12"
                    lastPlayed="2 days ago"
                />
            </div>

        </div>
    )
}