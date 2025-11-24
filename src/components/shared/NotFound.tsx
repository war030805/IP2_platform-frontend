import {Ghost} from "lucide-react";

interface NotFoundProps {
    name: string
    description: string
}

export function NotFound({ name, description }: NotFoundProps){
    return (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <Ghost className="w-12 h-12 text-muted-foreground mb-3" />
            <h2 className="text-xl font-semibold">{name}</h2>
            <p className="text-muted-foreground text-sm">
                {description}
            </p>
        </div>
    )
}