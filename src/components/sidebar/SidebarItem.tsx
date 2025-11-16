import {SidebarMenuButton, SidebarMenuItem} from "@/components/ui/sidebar.tsx";
import type {ReactElement} from "react";
import {useNavigate} from "react-router";


interface SidebarItemProps{
    icon: ReactElement
    title: string
    navigateTo: string
}

export function SidebarItem({icon, title, navigateTo} : SidebarItemProps){
    const navigate = useNavigate();

    return (
        <SidebarMenuItem>
            <SidebarMenuButton asChild>
                <button
                    type="button"
                    className="flex items-center gap-2"
                    onClick={() => navigate(navigateTo)}
                >
                    {icon}
                    <span className="font-bold">{title}</span>
                </button>
            </SidebarMenuButton>
        </SidebarMenuItem>
    );
}