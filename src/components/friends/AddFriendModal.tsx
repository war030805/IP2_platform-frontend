import { useState } from "react";
import {Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {useUsers} from "@/hooks/user/useUser.ts";
import {useFriends} from "@/hooks/friends/useFriends.ts";
import keycloak from "@/auth/keycloak.ts";


export function AddFriendModal({ open, onClose }: { open: boolean; onClose: () => void }) {
    const { users, isLoading } = useUsers();
    const { friends } = useFriends();

    const currentUserId = keycloak.tokenParsed?.sub;
    const [search, setSearch] = useState("");

    if (!open) return null;

    const filteredUsers = users
            ?.filter(u => u.id.id !== currentUserId)
            ?.filter(u =>
                !friends.some(f => f.id.id === u.id.id)
            )
            ?.filter(u =>
                u.displayName.toLowerCase().includes(search.toLowerCase())
            )
        ?? [];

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
                            <Button variant="secondary">
                                Add
                            </Button>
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
