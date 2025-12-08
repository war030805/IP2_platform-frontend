import { useEffect } from "react";
import {useSetUserStatus} from "@/hooks/user/useUser.ts";

export function useUserStatusPing(intervalMs = 60000) {
    const { setStatus } = useSetUserStatus();

    useEffect(() => {
        const sendOnline = async () => {
            await setStatus("ONLINE");
        };

        sendOnline();

        const interval = setInterval(sendOnline, intervalMs);

        return () => {
            clearInterval(interval);
        };
    }, [setStatus, intervalMs]);
}
