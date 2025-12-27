import {Loader2} from "lucide-react";

export function LoadingOverlay({message}: {message: string}) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Dark transparent background (niet klikbaar) */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

            {/* Overlay panel */}
            <div className="relative bg-[#0b1220] text-white p-8 rounded-xl shadow-2xl border border-gray-700 w-[90%] max-w-lg animate-fadeIn">
                <div className="flex flex-col items-center gap-4">
                    <Loader2
                        className="animate-spin"
                        size={80}
                    />

                    <h1 className="text-2xl font-bold">
                        Processing your purchase...
                    </h1>

                    <p className="text-gray-300 text-center">
                        {message}
                    </p>
                </div>
            </div>
        </div>
    )
}