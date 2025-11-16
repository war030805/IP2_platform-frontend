import { Sidebar, SidebarContent, SidebarGroup, SidebarMenu} from "@/components/ui/sidebar.tsx";
import {Coins, Library, MessageSquare, ShoppingBag, User, Users} from "lucide-react";
import {SidebarItem} from "@/components/sidebar/SidebarItem.tsx";

export function AppSideBar(){
    return(

            <Sidebar>
                <SidebarContent>
                    <SidebarGroup>
                        <SidebarContent>
                            <SidebarMenu className="p-2 space-y-4">
                                <SidebarItem icon={<ShoppingBag />} title="Store" navigateTo="/store"/>
                                <SidebarItem icon={<Library />} title="Library" navigateTo="/library"/>
                                <SidebarItem icon={<User />} title="Profile" navigateTo="/profile"/>
                                <SidebarItem icon={<Users />} title="Friends" navigateTo="/friends"/>
                                <SidebarItem icon={<MessageSquare />} title="Chat" navigateTo="/chat"/>
                                <SidebarItem icon={<Coins/>} title="Customization Shop" navigateTo="/customization-shop"/>
                            </SidebarMenu>
                        </SidebarContent>
                    </SidebarGroup>
                </SidebarContent>
            </Sidebar>
    )
}