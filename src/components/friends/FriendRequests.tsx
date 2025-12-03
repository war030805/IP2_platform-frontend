import {Card} from "@/components/ui/card.tsx";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {Button} from "@/components/ui/button.tsx";
import {useFriendRequests} from "@/hooks/friends/useFriends.ts";


export function FriendRequests(){
    const { friendRequests, isLoading, isError } = useFriendRequests();

    if(!friendRequests) return <p>No friendRequests</p>;
    if (isLoading) return <p>Loading requests...</p>;
    if (isError) return <p>Failed to load requests</p>;


    return (
        <>
            {friendRequests.length > 0 && (
                <div className="space-y-3">
                    <h2>Friend Requests ({friendRequests.length})</h2>
                    <div className="grid grid-cols-1 md:grid-cols-1 gap-3">
                        {friendRequests.map((request) => (
                            <Card key={request.sender.id.id} className="bg-slate-900 border-slate-800 p-4">
                                <div className="flex items-center gap-3">
                                    <Avatar className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500">
                                        <AvatarFallback className="bg-transparent text-white">
                                            {(request.sender.displayName ?? request.sender.username)
                                                .trim()
                                                .slice(0, 2)
                                                .toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                        <p>{request.sender.displayName ?? request.sender.username}</p>
                                        <p className="text-slate-400 text-sm">
                                            {/*todo level*/}
                                            Level 1 • {request.mutualFriends} mutual friends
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