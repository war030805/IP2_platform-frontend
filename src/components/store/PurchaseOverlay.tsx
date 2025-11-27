import { CheckCircle, XCircle, X } from "lucide-react";

export function PurchaseOverlay({ success, onClose }: { success: boolean, onClose: () => void }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Dark transparent background */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Overlay panel */}
            <div className="relative bg-[#0b1220] text-white p-8 rounded-xl shadow-2xl border border-gray-700 w-[90%] max-w-lg animate-fadeIn">

                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-400 hover:text-white transition"
                >
                    <X size={22} />
                </button>

                <div className="flex flex-col items-center gap-4">

                    {success ? (
                        <CheckCircle
                            className="text-green-400 animate-pop"
                            size={80}
                        />
                    ) : (
                        <XCircle
                            className="text-red-400 animate-pop"
                            size={80}
                        />
                    )}

                    <h1 className="text-2xl font-bold">
                        {success ? "Thanks for your purchase!" : "Oops! Something went wrong"}
                    </h1>

                    <p className="text-gray-300 text-center">
                        {success
                            ? "Have fun enjoying your new games!"
                            : "Your order could not be processed. Please try again."}
                    </p>
                </div>
            </div>
        </div>
    );
}
