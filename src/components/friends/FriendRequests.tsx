import {Card} from "@/components/ui/card.tsx";
import {Button} from "@/components/ui/button.tsx";
import {useAcceptFriendRequest, useCancelFriendRequest, useFriendRequests} from "@/hooks/friends/useFriendRequests.ts";
import {useState} from "react";
import type {FriendRequestId} from "@/model/friend.ts";
import {ConfirmDialog} from "@/components/store/cart/ConfirmDialog.tsx";
import {ProfilePicture} from "@/components/user/ProfilePicture.tsx";
import {Loader2} from "lucide-react";


export function FriendRequests(){
    const { friendRequests, isLoading, isError } = useFriendRequests();
    const cancelRequest = useCancelFriendRequest();
    const acceptRequest = useAcceptFriendRequest();

    const pending= cancelRequest.isPending || acceptRequest.isPending;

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
                                    <div className="w-12 h-12 rounded-full overflow-hidden">
                                        <ProfilePicture userId={request.sender.id.id} />
                                    </div>
                                    <div className="flex-1">
                                        <p>{request.sender.displayName ?? request.sender.username}</p>
                                        <p className="text-slate-400 text-sm">
                                            Level {request.sender.level} • {request.mutualFriends} mutual friends
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            disabled={pending}
                                            size="sm"
                                            className="bg-green-600 hover:bg-green-700"
                                            onClick={() => openConfirm("accept", request.id)}
                                        >
                                            {acceptRequest.isPending? <Loader2 className="h-4 w-4 animate-spin"/>: 'Accept'}
                                        </Button>
                                        <Button
                                            disabled={pending}
                                            size="sm"
                                            variant="destructive"
                                            onClick={() => openConfirm("decline", request.id)}
                                        >
                                            {cancelRequest.isPending? <Loader2 className="h-4 w-4 animate-spin"/>: 'Decline'}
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