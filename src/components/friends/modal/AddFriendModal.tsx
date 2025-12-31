import {useState} from "react";
import {Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle} from "@/components/ui/dialog.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import {useUsers} from "@/hooks/user/useUser.ts";
import {useFriends} from "@/hooks/friends/useFriends.ts";
import {useSendFriendRequest} from "@/hooks/friends/useFriendRequests.ts";
import axios from "axios";
import {useNavigate} from "react-router";
import {User} from "lucide-react";
import {useAuth} from "@/hooks/auth/useAuth.ts";
import {useSendingListState} from "@/hooks/useListState.ts";


export function AddFriendModal({open, onClose}: { open: boolean; onClose: () => void }) {
    const {users, isLoading} = useUsers();
    const {friends} = useFriends();
    const {setSendingId, removeSendingId, isSending} = useSendingListState();
    const sendRequest = useSendFriendRequest(removeSendingId);
    const navigate = useNavigate();

    const {userId: currentUserId} = useAuth();
    const [search, setSearch] = useState("");
    const [alreadySentIds, setAlreadySentIds] = useState<string[]>([]);

    if (!open) return null;

    const filteredUsers = users
            ?.filter(u => u.id.id !== currentUserId)
            ?.filter(u => !friends.some(f => f.id.id === u.id.id))
            ?.filter(u =>
                u.displayName.toLowerCase().includes(search.toLowerCase())
            )
            ?.slice(0, 10)
        ?? [];

    const handleSendRequest = (userId: string) => {
        setSendingId(userId);
        sendRequest.mutate(userId, {
            onError: (error) => {
                if (axios.isAxiosError(error) && error.response?.status === 400) {
                    setAlreadySentIds(prev => [...prev, userId]);
                }
            }
        });
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-md">
                <DialogHeader>
                    <DialogTitle>Add a Friend</DialogTitle>
                    <DialogDescription>
                        Search for users to add as friends.
                    </DialogDescription>
                </DialogHeader>

                <Input
                    placeholder="Search users..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="mt-2"
                />

                <div className="mt-4 space-y-3 max-h-80 overflow-y-auto">
                    {isLoading && <p>Loading users...</p>}

                    {filteredUsers.map(u => (
                        <div
                            key={u.id.id}
                            className="flex items-center justify-between p-2 border rounded-lg"
                        >
                            <div>
                                <p className="font-semibold">{u.displayName}</p>
                                <p className="text-sm text-gray-500">{u.email}</p>
                            </div>
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    onClick={() => navigate(`/profile/${u.id.id}`)}
                                >
                                    <User className="w-4 h-4"/>
                                </Button>
                                {alreadySentIds.includes(u.id.id) ? (
                                    <span className="text-gray-400 italic">Request Sent!</span>
                                ) : (
                                    <Button
                                        variant="secondary"
                                        onClick={() => handleSendRequest(u.id.id)}
                                        disabled={isSending(u.id.id)}
                                    >
                                        {isSending(u.id.id) ? "Sending..." : "Add"}
                                    </Button>
                                )}
                            </div>
                        </div>
                    ))}

                    {filteredUsers.length === 0 && !isLoading && (
                        <p className="text-center text-gray-400">No users found</p>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
