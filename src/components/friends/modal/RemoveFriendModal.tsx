import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter
} from "@/components/ui/dialog.tsx";
import { Button } from "@/components/ui/button.tsx";

export function ConfirmRemoveFriendModal({
                                             open,
                                             onClose,
                                             onConfirm,
                                             friendName
                                         }: {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    friendName: string;
}) {
    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-sm">
                <DialogHeader>
                    <DialogTitle>Remove Friend</DialogTitle>
                    <DialogDescription>
                        Are you sure you want to remove <strong>{friendName}</strong> from your friends list?
                        This action cannot be undone.
                    </DialogDescription>
                </DialogHeader>

                <DialogFooter className="flex justify-end gap-2">
                    <Button variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button variant="destructive" onClick={onConfirm}>
                        Remove
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
