import {Card} from "@/components/ui/card.tsx";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {Button} from "@/components/ui/button.tsx";
import {useAcceptFriendRequest, useCancelFriendRequest, useFriendRequests} from "@/hooks/friends/useFriendRequests.ts";
import {useState} from "react";
import type {FriendRequestId} from "@/model/friend.ts";
import {ConfirmDialog} from "@/components/store/cart/ConfirmDialog.tsx";


export function FriendRequests(){
    const { friendRequests, isLoading, isError } = useFriendRequests();
    const cancelRequest = useCancelFriendRequest();
    const acceptRequest = useAcceptFriendRequest();


    const [confirmOpen, setConfirmOpen] = useState(false);
    const [selectedRequestId, setSelectedRequestId] = useState<FriendRequestId | null>(null);
    const [selectedAction, setSelectedAction] = useState<"accept" | "decline" | null>(null);

    const openConfirm = (action: "accept" | "decline", requestId: FriendRequestId) => {
        setSelectedAction(action);
        setSelectedRequestId(requestId);
        setConfirmOpen(true);
    };

    const handleConfirm = async () => {
        if (!selectedRequestId || !selectedAction) return;

        if (selectedAction === "decline") {
            cancelRequest.mutate(selectedRequestId);
        }

        if (selectedAction === "accept") {
            acceptRequest.mutate(selectedRequestId);
        }
    };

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
                                        <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => openConfirm("accept", request.id)}
                                        >
                                            Accept
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="destructive"
                                            onClick={() => openConfirm("decline", request.id)}
                                        >
                                            Decline
                                        </Button>

                                        <ConfirmDialog
                                            open={confirmOpen}
                                            setOpen={setConfirmOpen}
                                            title={selectedAction === "accept" ? "Accept Friend Request?" : "Decline Friend Request?"}
                                            description={selectedAction === "accept"
                                                ? "Are you sure you want to accept this friend request?"
                                                : "Are you sure you want to decline this friend request?"}
                                            onConfirm={handleConfirm}
                                            trigger={<></>}
                                        />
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