import {Bell, Trophy, Users, Gamepad, SettingsIcon, Check, Trash2} from "lucide-react";
import {Card} from "@/components/ui/card.tsx";
import {ScrollArea} from "@/components/ui/scroll-area.tsx";
import {useDeleteAllNotifications, useNotifications, useReadAllNotifications} from "@/hooks/user/useUser.ts";
import type {Notification} from "@/model/user.ts";
import {Badge} from "@/components/ui/badge.tsx";
import {Button} from "@/components/ui/button.tsx";

export default function NotificationPage() {
    const {notifications = [], isLoading, isError} = useNotifications();
    const { markAllAsRead, isPending } = useReadAllNotifications();

    const deleteAll = useDeleteAllNotifications();

    const unreadCount = notifications.filter(n => !n.isRead).length;

    const getNotificationIcon = (type: string) => {
        switch (type) {
            case "FRIEND":
                return <Users className="w-6 h-6 text-purple-500"/>;
            case "ACHIEVEMENT":
                return <Trophy className="w-6 h-6 text-yellow-500"/>;
            case "GAME":
                return <Gamepad className="w-6 h-6 text-green-500"/>;
            case "SYSTEM":
                return <SettingsIcon className="w-6 h-6"/>;
            default:
                return <Bell className="w-6 h-6 text-slate-400"/>;
        }
    };

    if (isLoading) {
        return (
            <div className="max-w-4xl mx-auto p-6 text-center text-slate-400">
                Loading notifications...
            </div>
        );
    }

    if (isError) {
        return (
            <div className="max-w-4xl mx-auto p-6 text-center text-red-500">
                Failed to load notifications.
            </div>
        );
    }

    const handleClearAll = () => {
        deleteAll.mutate();
    };

    const formatDate = (isoString: string) => {
        const date = new Date(isoString);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMinutes = Math.floor(diffMs / 60000);

        if (diffMinutes < 1) return "just now";
        if (diffMinutes < 60) return `${diffMinutes} minute${diffMinutes !== 1 ? "s" : ""} ago`;
        const diffHours = Math.floor(diffMinutes / 60);
        if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? "s" : ""} ago`;
        const diffDays = Math.floor(diffHours / 24);
        if (diffDays < 7) return `${diffDays} day${diffDays !== 1 ? "s" : ""} ago`;

        return date.toLocaleDateString(undefined, {month: "short", day: "numeric"});
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
                <Bell className="w-8 h-8 text-purple-500"/>
                <div>
                    <h1 className="tracking-tight text-lg font-semibold">Notifications</h1>
                    {unreadCount > 0 && (
                        <p className="text-slate-400 text-sm">
                            You have {unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}
                        </p>
                    )}
                </div>
            </div>

            <div className="flex gap-2">
                {unreadCount > 0 && (
                <Button
                    variant="outline"
                    onClick={() => markAllAsRead()}
                    disabled={isPending}
                >
                    <Check className="w-4 h-4 mr-2" />
                    {isPending ? "Marking..." : "Mark all as read"}
                </Button>
                )}
                {notifications.length > 0 && (
                    <Button variant="outline" onClick={handleClearAll}>
                        <Trash2 className="w-4 h-4 mr-2" />
                        Clear all
                    </Button>
                )}
            </div>

            {notifications.length === 0 ? (
                <Card className="bg-slate-900/50 border-slate-800 p-12 text-center">
                    <Bell className="w-16 h-16 text-slate-600 mx-auto mb-4"/>
                    <h3 className="tracking-tight text-slate-400 mb-2">No notifications</h3>
                    <p className="text-slate-500 text-sm">You're all caught up!</p>
                </Card>
            ) : (
                <ScrollArea className="h-[calc(100vh-250px)]">
                    <div className="space-y-2 p-2">
                        {notifications.map((notification: Notification) => (
                            <Card
                                key={notification.notificationId}
                                className={`bg-slate-900/50 border-slate-800 p-4 transition-all hover:border-slate-700 ${
                                    !notification.isRead ? "border-l-4 border-l-purple-500 bg-slate-900/70" : ""
                                }`}
                            >
                                <div className="flex items-start gap-4">
                                    <div className="text-2xl mt-1">{getNotificationIcon(notification.type)}</div>
                                    <div className="flex-1 min-w-0">
                                        <p className={`text-sm ${!notification.isRead ? "text-white" : "text-slate-400"}`}>
                                            {notification.message}
                                        </p>
                                        <p className="text-xs text-slate-500 mt-1">{formatDate(notification.sentAt)}</p>
                                    </div>
                                    {!notification.isRead && (
                                        <Badge className="bg-red-500 text-white text-xs px-2 py-0.5">New</Badge>
                                    )}
                                </div>
                            </Card>
                        ))}
                    </div>
                </ScrollArea>
            )}
        </div>
    );
}
