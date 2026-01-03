import {Dialog, DialogContent, DialogTrigger} from "@/components/ui/dialog.tsx";
import {Portal} from "@radix-ui/react-dialog";
import {AlertTriangle} from "lucide-react";
import {Button} from "@/components/ui/button.tsx";
import {useNavigate} from "react-router";

interface DoesNotOwnGameDialogProps {
    open: boolean,
    setOpen: (open: boolean) => void
    gameId: string
}

export function DoesNotOwnGameDialog({
                                         open,
                                         setOpen,
                                         gameId,
                                     }: DoesNotOwnGameDialogProps) {

    const navigate = useNavigate();

    function onClick() {
        navigate(`/store/${gameId}`)
    }

    return (
        <Dialog open={open} onOpenChange={(open) => setOpen(!open)}>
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
                                    To join this lobby, you must buy the game first
                                </p>

                                <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                                    <Button onClick={onClick}>
                                        Go to gamePage
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Portal>
        </Dialog>
    )
}