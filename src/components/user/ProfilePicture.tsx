import {useAuth} from "@/hooks/auth/useAuth.ts";
import {useCosmeticsContext} from "@/hooks/cosmetic/useCosmeticsContext.ts";
import {useEquippedCosmetics} from "@/hooks/cosmetic/useCosmetics.ts";
import {useUser} from "@/hooks/user/useUser.ts";

interface ProfilePictureProps {
    userId?: string;
}

export function ProfilePicture({ userId: targetUserId }: ProfilePictureProps) {
    const { userId: authUserId } = useAuth();

    const isOwnProfile = !targetUserId || targetUserId === authUserId;
    const effectiveUserId = targetUserId || authUserId;

    const { user } = useUser(effectiveUserId!);

    const { data: externalEquipped } = useEquippedCosmetics(
        targetUserId ?? "",
        !isOwnProfile
    );

    const cosmeticsContext = useCosmeticsContext();

    const equipped = isOwnProfile
        ? cosmeticsContext?.equipped
        : {
            icon: externalEquipped?.find(item => item.type === "ICON" && item.equipped),
            frame: externalEquipped?.find(item => item.type === "FRAME" && item.equipped)
        };

    const icon = equipped?.icon;
    const frame = equipped?.frame;

    return (
        /* De hoofdcontainer heeft GEEN overflow-hidden meer */
        <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">

            {/* FRAME: staat buiten de avatar container */}
            {frame?.imageUrl && (
                <img
                    src={frame.imageUrl}
                    /* scale-125 maakt hem groter dan de 24x24 box. z-20 zet hem bovenop de avatar */
                    className="absolute inset-0 w-full h-full z-20 pointer-events-none scale-[1.30]"
                    alt="profile frame"
                />
            )}

            {/* AVATAR CONTAINER: Deze heeft wel overflow-hidden voor de ronde foto */}
            <div className="w-full h-full rounded-full bg-gradient-to-br from-sky-400 to-purple-700 overflow-hidden z-10 border-2 border-transparent">
                {icon?.imageUrl ? (
                    <img
                        src={icon.imageUrl}
                        alt="avatar"
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="flex items-center justify-center w-full h-full">
                        <p className="text-white text-2xl font-bold">
                            {user?.username ? user.username.substring(0, 2).toUpperCase() : "??"}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}