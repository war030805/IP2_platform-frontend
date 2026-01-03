import {Card, CardContent} from "@/components/ui/card.tsx";
import {AlertCircle} from "lucide-react";
import {Button} from "@/components/ui/button.tsx";

interface ErrorProps {
    name?: string
}

export function Error({ name= "error" }: ErrorProps) {
    return (
        <div className="flex flex-col items-center justify-center h-[60vh]">
            <Card className="p-6 max-w-sm text-center">
                <CardContent className="flex flex-col items-center gap-3">
                    <AlertCircle className="w-10 h-10 text-red-500" />
                    <h2 className="font-semibold text-lg">Oops...</h2>
                    <p className="text-sm text-muted-foreground">
                        {name}
                    </p>
                    <Button
                        variant="outline"
                        onClick={() => window.location.reload()}
                    >
                        Try Again
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}