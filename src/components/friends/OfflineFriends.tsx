import type {Friend} from "@/pages/friends/FriendsPage.tsx";
import {Card} from "@/components/ui/card.tsx";
import {Avatar, AvatarFallback} from "@/components/ui/avatar.tsx";
import {Button} from "@/components/ui/button.tsx";
import {MessageSquare} from "lucide-react";

interface OfflineFriendsProps {
    friends: Friend[];
}

const getStatusColor = (status: string) => {
    switch (status) {
        case "online":
            return "bg-green-500";
        case "playing":
            return "bg-blue-500";
        case "offline":
            return "bg-slate-500";
        default:
            return "bg-slate-500";
    }
};

export function OfflineFriends({friends}: OfflineFriendsProps) {
    return (
        <div className="space-y-3">
            <h2>Offline ({friends.filter(f => f.status === "offline").length})</h2>
            <div className="grid grid-cols-1 gap-2">
                {friends
                    .filter(f => f.status === "offline")
                    .map((friend) => (
                        <Card key={friend.id} className="bg-slate-900/50 border-slate-800 p-3">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <Avatar className="w-10 h-10 bg-gradient-to-br from-slate-600 to-slate-700">
                                        <AvatarFallback className="bg-transparent text-white">
                                            {friend.avatar}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className={`absolute bottom-0 right-0 w-3 h-3 ${getStatusColor(friend.status)} rounded-full border-2 border-slate-900`} />
                                </div>
                                <div className="flex-1">
                                    <p className="text-slate-400">{friend.name}</p>
                                    <p className="text-slate-500 text-sm">Level {friend.level}</p>
                                </div>
                                <Button size="sm" variant="ghost">
                                    <MessageSquare className="w-4 h-4" />
                                </Button>
                            </div>
                        </Card>
                    ))}
            </div>
        </div>
    )
}