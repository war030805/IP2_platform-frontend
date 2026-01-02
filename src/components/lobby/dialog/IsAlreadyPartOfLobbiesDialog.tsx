import {AlertTriangle} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Dialog, DialogContent, DialogTrigger} from "@/components/ui/dialog.tsx";
import {Portal} from "@radix-ui/react-dialog";

type IsAlreadyPartOfLobbiesDialogProps = {
    leaveLobbies: () => void
    onCancel: () => void,
    open: boolean,
    setOpen: (open: boolean) => void,
};

export function IsAlreadyPartOfLobbiesDialog({
                                                 leaveLobbies,
                                                 onCancel,
                                                 open,
                                                 setOpen
                                             }: IsAlreadyPartOfLobbiesDialogProps) {
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{}</DialogTrigger>
            <Portal>
                <DialogContent>
                    <div className="w-full">
                        <div className="flex items-start gap-3">
                            <div className="mt-1">
                                <AlertTriangle size={22} className="text-yellow-400"/>
                            </div>

                            <div className="flex-1">
                                <h2 className="text-lg font-semibold">You’re already in a lobby</h2>

                                <p className="mt-2 text-sm text-muted-foreground">
                                    To join this lobby, you must leave your current lobby first.
                                </p>

                                <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                                    <Button variant="outline" onClick={onCancel}>
                                        Don’t leave
                                    </Button>

                                    <Button onClick={leaveLobbies}>
                                        "Leave current lobbies"
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Portal>
        </Dialog>
    );
}