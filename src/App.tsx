import {ThemeProvider} from "@/components/theme-provider.tsx";
import {SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarMenu} from "@/components/ui/sidebar.tsx";
import {Coins, Gamepad2, Library, MessageSquare, ShoppingBag, User, Users} from "lucide-react";
import {SidebarItem} from "@/components/sidebar/SidebarItem.tsx";
import {Button} from "@/components/ui/button.tsx";

function App() {

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <div className="flex flex-col">
            <header className="h-[4em] bg-[var(--sidebar)] border-b border-sidebar-border flex items-center justify-between p-4">
                <div className="flex items-center">
                    <Gamepad2 size={32} className="text-[#983ee5] mr-1 " />
                    <div>GameVerse</div>
                </div>

                <div className="flex items-center gap-4">
                    <Button className="bg-[#1f1f1f] text-[#906e0d] border-1 border-[#a87e0a]">
                        <Coins/> 2.450
                    </Button>
                    <Button className="bg-white text-black">Cart</Button>
                </div>

            </header>

            <SidebarProvider>
                <Sidebar>
                    <SidebarContent>
                        <SidebarGroup>
                            <SidebarContent>
                                <SidebarMenu className="p-2 space-y-4">
                                    <SidebarItem icon={<ShoppingBag />} title="Store"/>
                                    <SidebarItem icon={<Library />} title="Library"/>
                                    <SidebarItem icon={<User />} title="Profile"/>
                                    <SidebarItem icon={<Users />} title="Friends"/>
                                    <SidebarItem icon={<MessageSquare />} title="Chat"/>
                                    <SidebarItem icon={<Coins/>} title="Customization Shop"/>
                                </SidebarMenu>
                            </SidebarContent>
                        </SidebarGroup>
                    </SidebarContent>
                </Sidebar>
            </SidebarProvider>
        </div>


    </ThemeProvider>


  )
}

export default App
