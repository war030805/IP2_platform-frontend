import {Loader} from "lucide-react";
import {useFriends} from "@/hooks/friends/useFriends.ts";
import {useLobbyInvite} from "@/hooks/lobby/useLobbyInvite.ts";
// ⬇️ pas dit pad aan naar waar jouw hook staat


interface FriendsInviteListProps {
    lobbyId: string;
    lobbyMemberIds: string[]; // host + members
}

export function FriendsInviteList({lobbyId, lobbyMemberIds}: FriendsInviteListProps) {
    const {friends, isLoading, isError} = useFriends(); // verwacht: friends: {id, displayName}[]
    const {invite, isPending, isError: isErrorInvite} = useLobbyInvite();
    // bv. invite({ lobbyId, friendId })

    if (isLoading) {
        return (
            <div className="mt-10">
                <h2 className="text-xl font-bold mb-4">Friends you can invite</h2>
                <Loader className="animate-spin" />
            </div>
        );
    }

    if (isError) {
        return (
            <div className="mt-10">
                <h2 className="text-xl font-bold mb-4">Friends you can invite</h2>
                <p className="text-sm text-red-400">Could not load friends.</p>
            </div>
        );
    }

    if (!friends || friends.length === 0) {
        return (
            <div className="mt-10">
                <h2 className="text-xl font-bold mb-2">Friends you can invite</h2>
                <p className="text-sm text-gray-500">
                    You have no friends to invite yet. Add some friends first!
                </p>
            </div>
        );
    }

    const handleInvite = (friendId: string) => {
        invite({ lobbyId, friendId }); // ⬅️ pas dit aan aan jouw API shape
    };

    return (
        <div className="mt-10">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-xl font-bold">Friends you can invite</h2>
                    <p className="text-gray-500 mt-1 text-sm">
                        Invite your friends to join this lobby.
                    </p>
                </div>
            </div>

            {/*<div className="grid grid-cols-3 gap-4">*/}
            {/*    {friends.map((friend: {id: string; displayName: string}) => {*/}
            {/*        const alreadyInLobby = lobbyMemberIds.includes(friend.id);*/}

            {/*        return (*/}
            {/*            <FriendInviteCard*/}
            {/*                key={friend.id}*/}
            {/*                friendId={friend.id}*/}
            {/*                displayName={friend.displayName}*/}
            {/*                disabled={alreadyInLobby || isPending}*/}
            {/*                alreadyInLobby={alreadyInLobby}*/}
            {/*                onInvite={handleInvite}*/}
            {/*            />*/}
            {/*        );*/}
            {/*    })}*/}
            {/*</div>*/}

            {isErrorInvite && (
                <p className="mt-2 text-xs text-red-400">
                    Something went wrong while sending an invite.
                </p>
            )}
        </div>
    );
}