import {
    Sidebar,
    SidebarContent,

    SidebarGroup,
    SidebarMenu,
} from "@/components/ui/sidebar.tsx";
import {Coins, Library, MessageSquare, ShoppingBag, User, Users} from "lucide-react";
import {SidebarItem} from "@/components/sidebar/SidebarItem.tsx";

import {useAuth} from "@/hooks/auth/useAuth.ts";
import {useFriendRequests} from "@/hooks/friends/useFriendRequests.ts";

export function AppSideBar() {
    const { userId } = useAuth();
    const { friendRequests, isLoading, isError } = useFriendRequests();

    let friendRequestIndicator: string | number | null = null;

    if (isError) {
        friendRequestIndicator = "ERROR";
    } else if (isLoading) {
        friendRequestIndicator = "...";
    } else if (friendRequests && friendRequests.length > 0) {
        friendRequestIndicator = friendRequests.length;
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
                        </SidebarMenu>
                    </SidebarContent>
                </SidebarGroup>
            </SidebarContent>

        </Sidebar>
    );
}