import {Card} from "@/components/ui/card.tsx";
import {Button} from "@/components/ui/button.tsx";
import {ChartColumnStacked, MessageSquare, Trash2, User} from "lucide-react";
import {type Friend, getStatusColor} from "@/model/friend.ts";
import {ConfirmRemoveFriendModal} from "@/components/friends/modal/RemoveFriendModal.tsx";
import {useRemoveFriendModal} from "@/hooks/friends/useRemoveFriendModal.ts";
import {useNavigate} from "react-router";
import {ProfilePicture} from "@/components/user/ProfilePicture.tsx";

interface OfflineFriendsProps {
    friends: Friend[];
    setShowComparison: (b: boolean) => void;
    setSelectedFriendCompare: (s: string) => void;
    setSelectedFriendName: (s: string) => void;
}


export function OfflineFriends({friends, setShowComparison, setSelectedFriendCompare, setSelectedFriendName}: OfflineFriendsProps) {
    const {
        removeOpen,
        selectedFriend,
        openRemoveModal,
        closeRemoveModal,
        handleRemoveFriend
    } = useRemoveFriendModal();
    const navigate = useNavigate();

    return (
        <div className="space-y-3">
            <h2>Offline ({friends.length})</h2>

            {friends.length === 0 && (
                <p className="text-md font-medium text-gray-400">No friends offline at the moment!</p>
            )}

            <div className="flex flex-col gap-2">
                {friends.map((friend) => (
                    <Card
                        key={friend.id.id}
                        className="bg-slate-900/50 border-slate-800 p-3 flex flex-row items-start gap-4"
                    >
                        <div className="relative">
                            <div className="scale-[0.75] origin-center">
                                <ProfilePicture userId={friend.id.id} />
                            </div>
                            <div
                                className={`absolute bottom-0 right-0 w-3 h-3 ${getStatusColor(friend.status)} rounded-full border-2 border-slate-900`}
                            />
                        </div>

                        <div className="flex flex-col justify-start">
                            <p className="text-slate-400 font-medium">{friend.name}</p>
                            <p className="text-slate-500 text-sm">Level {friend.level}</p>
                            <p className="text-slate-500 text-xs">
                                Last seen: {new Date(friend.lastSeen).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} on{" "}
                                {new Date(friend.lastSeen).toLocaleDateString()}
                            </p>
                        </div>

                        <div className="ml-auto flex gap-2">
                            <Button
                                size="sm"
                                variant="outline"
                                onClick={() => navigate(`/profile/${friend.id.id}`)}
                                title="View Profile"
                            >
                                <User className="w-4 h-4" />
                            </Button>
                            <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                    setShowComparison(true);
                                    setSelectedFriendCompare(friend.id.id);
                                    setSelectedFriendName(friend.name);
                                }}
                                title="View Profile"
                            >
                                <ChartColumnStacked className="w-4 h-4" />
                            </Button>
                            <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => navigate(`/chat?friendId=${friend.friendShipId.id}`)}
                            >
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
                        onConfirm={() => handleRemoveFriend()}
                        friendName={selectedFriend.name}
                    />
                )}
            </div>


        </div>
    )
}