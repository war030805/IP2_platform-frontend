import {SidebarMenuButton, SidebarMenuItem} from "@/components/ui/sidebar.tsx";
import type {ReactElement} from "react";
import {useNavigate} from "react-router";
import {useAuth} from "@/hooks/auth/useAuth.ts";


interface SidebarItemProps {
    icon: ReactElement,
    title: string,
    navigateTo: string,
    badge?: string | number | null
}

export function SidebarItem({icon, title, navigateTo, badge}: SidebarItemProps) {
    const {isAuthenticated} = useAuth()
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

                    {badge && isAuthenticated && (
                        <span className="ml-auto rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white">
                            {badge}
                        </span>
                    )}
                </button>
            </SidebarMenuButton>
        </SidebarMenuItem>
    );
}