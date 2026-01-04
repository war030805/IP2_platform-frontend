import {Card} from "@/components/ui/card.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Badge} from "@/components/ui/badge.tsx";
import {ChartColumnStacked, Gamepad2, MessageSquare, Trash2, User} from "lucide-react";
import {type Friend, getStatusColor} from "@/model/friend.ts";
import {ConfirmRemoveFriendModal} from "@/components/friends/modal/RemoveFriendModal.tsx";
import {useRemoveFriendModal} from "@/hooks/friends/useRemoveFriendModal.ts";
import {useNavigate} from "react-router";
import {ProfilePicture} from "@/components/user/ProfilePicture.tsx";

interface OnlineFriendsProps {
    friends: Friend[];
    setShowComparison: (b: boolean) => void;
    setSelectedFriendCompare: (s: string) => void;
    setSelectedFriendName: (s: string) => void;
}

export function OnlineFriends({friends, setShowComparison, setSelectedFriendCompare, setSelectedFriendName}: OnlineFriendsProps) {
    const {
        removeOpen,
        selectedFriend,
        openRemoveModal,
        closeRemoveModal,
        handleRemoveFriend
    } = useRemoveFriendModal();
    const navigate = useNavigate();

    return (<div className="space-y-3">
        <h2>Online ({friends.length})</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {friends.length === 0 && (
                    <p className="text-md font-medium text-gray-400">No friends online at the moment!</p>
            )}

            {friends
                .map((friend) => (
                    <Card key={friend.id.id}
                          className="relative bg-slate-900 border-slate-800 p-4 hover:border-slate-700 transition-colors">
                        <button
                            className="absolute top-2 right-2 text-red-400 hover:text-red-300 transition-colors"
                            onClick={() => openRemoveModal(friend)}
                        >
                            <Trash2 className="w-4 h-4"/>
                        </button>

                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <div className="relative">
                                    <div className="scale-[0.75] origin-center">
                                        <ProfilePicture userId={friend.id.id} />
                                    </div>
                                    <div
                                        className={`absolute bottom-0 right-0 w-3 h-3 ${getStatusColor(friend.status)} rounded-full border-2 border-slate-900`}
                                    />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <p className="truncate">{friend.name}</p>
                                    <Badge variant="outline" className="text-xs mt-1">
                                        Level {friend.level}
                                    </Badge>
                                </div>
                            </div>

                            {/*todo: ophalen currentGame*/}
                            {friend.currentGame && (
                                <div
                                    className="flex items-center gap-2 text-sm text-slate-400 bg-slate-800/50 rounded p-2">
                                    <Gamepad2 className="w-4 h-4 text-blue-500 flex-shrink-0"/>
                                    <span className="truncate">{friend.currentGame}</span>
                                </div>
                            )}

                            <div className="flex gap-2">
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
                                    variant="outline"
                                    className="flex-1"
                                    onClick={() => navigate(`/chat?friendId=${friend.friendShipId.id}`)}
                                >
                                    <MessageSquare className="w-4 h-4 mr-1"/>
                                    Message
                                </Button>

                                {/*kunnen we later nog doen*/}
                                {/*<Button size="sm" variant="outline" className="flex-1">*/}
                                {/*    Join*/}
                                {/*</Button>*/}
                            </div>
                        </div>
                    </Card>
                ))}
        </div>

        {selectedFriend && (
            <ConfirmRemoveFriendModal
                open={removeOpen}
                onClose={closeRemoveModal}
                onConfirm={handleRemoveFriend}
                friendName={selectedFriend.name}
            />
        )}
    </div>)
}