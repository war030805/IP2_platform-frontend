import {Loader2} from "lucide-react";

interface LoadingProps {
    name?:string
}

export function Loading({name= "loading..."}: LoadingProps) {
    return (
        <div className="flex flex-col items-center justify-center h-[60vh] gap-3 text-muted-foreground">
            <Loader2 className="w-8 h-8 animate-spin" />
            <p className="text-sm">{name}</p>
        </div>
    )
}