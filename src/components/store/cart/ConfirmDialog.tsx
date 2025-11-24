import {
    Dialog,
    DialogContent,
    DialogDescription, DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog.tsx";
import {Portal} from "@radix-ui/react-dialog";
import {Button} from "@/components/ui/button.tsx";

interface ConfirmDialogProps {
    open: boolean;
    setOpen: (val: boolean) => void;
    title: string;
    description: string;
    onConfirm: () => void;
    trigger: React.ReactNode;
}

export function ConfirmDialog({ open, setOpen, title, description, onConfirm, trigger }: ConfirmDialogProps) {
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{trigger}</DialogTrigger>
            <Portal>
                <DialogContent className="sm:max-w-[400px]">
                    <DialogHeader>
                        <DialogTitle>{title}</DialogTitle>
                        <DialogDescription>{description}</DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                        <Button onClick={() => { onConfirm(); setOpen(false); }}>Confirm</Button>
                    </DialogFooter>
                </DialogContent>
            </Portal>
        </Dialog>
    );
}