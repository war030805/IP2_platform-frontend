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
    const handleConfirm = async () => {
        try {
            await onConfirm(); // voer async actie uit als dat nodig is
        } catch (err) {
            console.error("Error during confirm action", err);
        } finally {
            setOpen(false); // sluit altijd de dialog
        }
    };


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
                        <Button onClick={handleConfirm}>Confirm</Button>
                    </DialogFooter>
                </DialogContent>
            </Portal>
        </Dialog>
    );
}