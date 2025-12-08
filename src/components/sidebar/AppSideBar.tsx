import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarMenu, SidebarMenuButton,
    SidebarMenuItem
} from "@/components/ui/sidebar.tsx";
import {Coins, Library, LogOut, MessageSquare, ShoppingBag, User, Users} from "lucide-react";
import {SidebarItem} from "@/components/sidebar/SidebarItem.tsx";

import {useAuth} from "@/hooks/auth/useAuth.ts";

export function AppSideBar(){

    const {logout, userId} = useAuth()

    return(

            <Sidebar className="h-[100%]">
                <SidebarContent>
                    <SidebarGroup>
                        <SidebarContent>
                            <SidebarMenu className="p-2 space-y-4">
                                <SidebarItem icon={<ShoppingBag />} title="Store" navigateTo="/store"/>
                                <SidebarItem icon={<Library />} title="Library" navigateTo="/library"/>
                                <SidebarItem icon={<User />} title="Profile" navigateTo={`/profile/${userId}`}/>
                                <SidebarItem icon={<Users />} title="Friends" navigateTo="/friends"/>
                                <SidebarItem icon={<MessageSquare />} title="Chat" navigateTo="/chat"/>
                                <SidebarItem icon={<Coins/>} title="Customization Shop" navigateTo="/customization-shop"/>
                            </SidebarMenu>
                        </SidebarContent>
                    </SidebarGroup>
                </SidebarContent>
                <SidebarFooter>
                    <SidebarGroup>
                        <SidebarContent>
                            <SidebarMenu className="p-2 space-y-4">
                                <SidebarMenuItem>
                                    <SidebarMenuButton asChild>
                                        <button
                                            type="button"
                                            className="flex items-center gap-2"
                                            onClick={logout}
                                        >
                                            {<LogOut />}
                                            <span className="font-bold">Logout</span>
                                        </button>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            </SidebarMenu>
                        </SidebarContent>
                    </SidebarGroup>
                </SidebarFooter>
            </Sidebar>
    )
}