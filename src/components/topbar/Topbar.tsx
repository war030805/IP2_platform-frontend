import {Coins, Gamepad2,} from "lucide-react";
import {Button} from "@/components/ui/button.tsx";


export function Topbar(){
    return(
        <header className="h-[4em] bg-[var(--sidebar)] border-b border-sidebar-border flex items-center justify-between p-4">
            <div className="flex items-center">
                <Gamepad2 size={32} className="text-[#983ee5] mr-1 " />
                <div className="text-sm">GameVerse</div>
            </div>

            <div className="flex items-center gap-4">
                <Button className="bg-[#1f1f1f] text-[#f0b100] border-1 border-[#a87e0a]">
                    <Coins/> 2.450
                </Button>
                <Button className="bg-white text-black font-bold">Cart</Button>
            </div>

        </header>
    )
}