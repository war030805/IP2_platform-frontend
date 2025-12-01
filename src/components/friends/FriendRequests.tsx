import {Card} from "@/components/ui/card.tsx";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {Button} from "@/components/ui/button.tsx";
import type {FriendRequest} from "@/pages/friends/FriendsPage.tsx";

interface FriendRequestsProps {
    requests: FriendRequest[];
}
export function FriendRequests({requests}: FriendRequestsProps) {
    return (
        <>
            {requests.length > 0 && (
                <div className="space-y-3">
                    <h2>Friend Requests ({requests.length})</h2>
                    <div className="grid grid-cols-1 md:grid-cols-1 gap-3">
                        {requests.map((request) => (
                            <Card key={request.friend.id} className="bg-slate-900 border-slate-800 p-4">
                                <div className="flex items-center gap-3">
                                    <Avatar className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500">
                                        <AvatarFallback className="bg-transparent text-white">
                                            {request.friend.avatar}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                        <p>{request.friend.name}</p>
                                        <p className="text-slate-400 text-sm">
                                            Level {request.friend.level} • {request.mutualFriends} mutual friends
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                            Accept
                                        </Button>
                                        <Button size="sm" variant="destructive">
                                            Decline
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            )}
        </>
    )
}