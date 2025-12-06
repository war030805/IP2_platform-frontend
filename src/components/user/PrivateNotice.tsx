import { Lock } from "lucide-react";

export function PrivateNotice({ text = "This profile section is private" }: { text?: string }) {
    return (
        <div className="mt-8 flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-slate-600 bg-slate-800/50 p-8 text-center text-slate-300">
            <Lock className="h-8 w-8 text-slate-400" />
            <p className="font-semibold">{text}</p>
        </div>
    );
}