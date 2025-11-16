import {SidebarMenuButton, SidebarMenuItem} from "@/components/ui/sidebar.tsx";
import type {ReactElement} from "react";


interface SidebarItemProps{
    icon: ReactElement
    title: string
}

export function SidebarItem({icon, title} : SidebarItemProps){
    return (
        <SidebarMenuItem>
            <SidebarMenuButton asChild>
                <button
                    type="button"
                    className="flex items-center gap-2"
                >
                    {icon}
                    <span className="font-bold">{title}</span>
                </button>
            </SidebarMenuButton>
        </SidebarMenuItem>
    );
}