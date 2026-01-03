import {UserPlus} from "lucide-react";

interface FriendInviteCardProps {
    friendId: string;
    displayName: string;
    disabled: boolean;
    alreadyInLobby: boolean;
    onInvite: (friendId: string) => void;
}

export function FriendInviteCard({
                                     friendId,
                                     displayName,
                                     disabled,
                                     alreadyInLobby,
                                     onInvite,
                                 }: FriendInviteCardProps) {
    const initials = displayName.substring(0, 2).toUpperCase();

    return (
        <div className="flex items-center justify-between p-4 bg-[var(--card)] border border-slate-700 rounded-sm">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full border border-slate-600 flex items-center justify-center text-xs">
                    {initials}
                </div>
                <div className="flex flex-col">
                    <span className="text-sm font-semibold">{displayName}</span>
                    {alreadyInLobby && (
                        <span className="text-[0.7rem] text-gray-500">
                            Already in this lobby
                        </span>
                    )}
                </div>
            </div>

            <button
                className={`flex items-center gap-1 text-xs px-2 py-1 rounded-sm border 
                    ${
                    disabled
                        ? "border-slate-700 text-gray-500 cursor-not-allowed"
                        : "border-green-500 text-green-400 hover:bg-green-500 hover:text-[var(--background)]"
                }`}
                disabled={disabled}
                onClick={() => onInvite(friendId)}
            >
                <UserPlus size={12}/>
                Invite
            </button>
        </div>
    );
}