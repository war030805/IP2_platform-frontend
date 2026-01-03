import {MostPlayedGameBox} from "@/components/friends/statistics/boxes/MostPlayedGameBox.tsx";
import {TimePlayedBox} from "@/components/friends/statistics/boxes/TimePlayedBox.tsx";
import {LibraryBox} from "@/components/friends/statistics/boxes/LibraryBox.tsx";
import {X} from "lucide-react";
import type {ProfileStatistic} from "@/model/gameStatistics.ts";

interface ComparisonOverlayProps {
    className?: string;
    setShowComparison: (b: boolean) => void;
    yourStatistics: ProfileStatistic | undefined;
    friendStatistics: ProfileStatistic | undefined;
    selectedFriendName: string
}

export function ComparisonOverlay({className, setShowComparison, yourStatistics, friendStatistics, selectedFriendName} : ComparisonOverlayProps) {
    return (
        <div className={`fixed inset-0 z-50 flex items-center justify-center ${className}`}>
            <div className="absolute flex items-center justify-center inset-0 bg-black/60 backdrop-blur-sm">
                <div className="w-[75%] border-1 border-purple-700 rounded-xl shadow-lg shadow-purple-700/70">
                    <div className="flex items-center justify-between p-6 border-b-1 border-purple-700 bg-gradient-to-r from-purple-700/40 to-slate-900/90 rounded-t-xl ">
                        <div>
                            <h1 className="text-2xl font-bold">
                                Stats Comparison
                            </h1>
                        </div>
                        <div>
                            <X
                                onClick={() => setShowComparison(false)}
                                className="cursor-pointer hover:scale-120 transition duration-500"
                            />
                        </div>
                    </div>
                    <div className="p-6 flex flex-col gap-6 items-start justify-start bg-slate-900/40 rounded-b-xl">
                        <MostPlayedGameBox yourStatistics={yourStatistics} friendStatistics={friendStatistics} friendName={selectedFriendName}/>
                        <div className="flex w-full gap-4">
                            <TimePlayedBox yourStatistics={yourStatistics} friendStatistics={friendStatistics} friendName={selectedFriendName} />
                            <LibraryBox yourStatistics={yourStatistics} friendStatistics={friendStatistics} friendName={selectedFriendName}/>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}