import {useState} from "react";

export function useSendingListState() {
    const [sendingListIds, setSendingListIds] = useState<Record<string, boolean>>({});

    function setSendingId(id: string) {
        setSendingListIds({...sendingListIds, [id]: true});
    }

    function removeSendingId(id: string) {
        setSendingListIds({...sendingListIds, [id]: false});
    }

    function isSending(id: string) {
        return sendingListIds[id] || false;
    }
    return {
        isSending,
        setSendingId,
        removeSendingId,
    }
}