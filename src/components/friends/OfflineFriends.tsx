import {Card} from "@/components/ui/card.tsx";
import {Avatar, AvatarFallback} from "@/components/ui/avatar.tsx";
import {Button} from "@/components/ui/button.tsx";
import {MessageSquare, Trash2} from "lucide-react";
import type {Friend} from "@/model/friend.ts";
import {ConfirmRemoveFriendModal} from "@/components/friends/modal/RemoveFriendModal.tsx";
import {useRemoveFriendModal} from "@/hooks/friends/useRemoveFriendModal.ts";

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
    const {
        removeOpen,
        selectedFriend,
        openRemoveModal,
        closeRemoveModal,
        handleRemoveFriend
    } = useRemoveFriendModal();

    return (
        <div className="space-y-3">
            <h2>Offline ({friends.length})</h2>

            {friends.length === 0 && (
                <p className="text-md font-medium text-gray-400">No friends offline at the moment!</p>
            )}

            <div className="grid grid-cols-1 gap-2">
                {friends.map((friend) => (
                    <Card
                        key={friend.id.id}
                        className="bg-slate-900/50 border-slate-800 p-3 flex justify-between items-center"
                    >
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <Avatar className="w-10 h-10 bg-gradient-to-br from-slate-600 to-slate-700">
                                    <AvatarFallback className="bg-transparent text-white">
                                        {friend.avatar}
                                    </AvatarFallback>
                                </Avatar>
                                <div
                                    className={`absolute bottom-0 right-0 w-3 h-3 ${getStatusColor(friend.status)} rounded-full border-2 border-slate-900`}
                                />
                            </div>

                            <div>
                                <p className="text-slate-400">{friend.name}</p>
                                <p className="text-slate-500 text-sm">Level {friend.level}</p>
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <Button size="sm" variant="ghost">
                                <MessageSquare className="w-4 h-4" />
                            </Button>

                            <Button
                                size="sm"
                                variant="ghost"
                                className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                                onClick={() => openRemoveModal(friend)}
                            >
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </div>
                    </Card>
                ))}

                {selectedFriend && (
                    <ConfirmRemoveFriendModal
                        open={removeOpen}
                        onClose={closeRemoveModal}
                        onConfirm={() => {handleRemoveFriend()}}
                        friendName={selectedFriend.name}
                    />
                )}
            </div>
        </div>
    );
}