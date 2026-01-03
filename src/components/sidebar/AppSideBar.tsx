import {
    Sidebar,
    SidebarContent,

    SidebarGroup,
    SidebarMenu,
} from "@/components/ui/sidebar.tsx";
import {Bell, Coins, Library, MessageSquare, ShoppingBag, User, Users} from "lucide-react";
import {SidebarItem} from "@/components/sidebar/SidebarItem.tsx";

import {useAuth} from "@/hooks/auth/useAuth.ts";
import {useFriendRequests} from "@/hooks/friends/useFriendRequests.ts";
import {useNotifications} from "@/hooks/user/useUser.ts";

export function AppSideBar() {
    const { userId } = useAuth();
    const { friendRequests, isLoading, isError } = useFriendRequests();
    const { notifications, isLoading: nLoading, isError: nError } = useNotifications();


    let friendRequestIndicator: string | number | null = null;

    if (isError) {
        friendRequestIndicator = "ERROR";
    } else if (isLoading) {
        friendRequestIndicator = "...";
    } else if (friendRequests && friendRequests.length > 0) {
        friendRequestIndicator = friendRequests.length;
    }

    let notificationIndicator: string | number | null = null;

    if (nError) {
        notificationIndicator = "ERROR";
    } else if (nLoading) {
        notificationIndicator = "...";
    } else if (notifications && notifications.length > 0) {
        const unreadCount = notifications.filter(n => !n.isRead).length;
        notificationIndicator = unreadCount > 0 ? unreadCount : null;
    }

    return (
        <Sidebar className="h-[100%]">
            <SidebarContent>
                <SidebarGroup>
                    <SidebarContent>
                        <SidebarMenu className="p-2 space-y-4">
                            <SidebarItem icon={<ShoppingBag />} title="Store" navigateTo="/store" />
                            <SidebarItem icon={<Library />} title="Library" navigateTo="/library" />
                            <SidebarItem icon={<User />} title="Profile" navigateTo={`/profile/${userId}`} />
                            <SidebarItem
                                icon={<Users />}
                                title="Friends"
                                navigateTo="/friends"
                                badge={friendRequestIndicator}
                            />
                            <SidebarItem icon={<MessageSquare />} title="Chat" navigateTo="/chat" />
                            <SidebarItem icon={<Coins />} title="Customization Shop" navigateTo="/customization-shop" />
                            <SidebarItem icon={<Bell />} title="Notifications" navigateTo="/notifications" badge={notificationIndicator} />
                        </SidebarMenu>
                    </SidebarContent>
                </SidebarGroup>
            </SidebarContent>

        </Sidebar>
    );
}