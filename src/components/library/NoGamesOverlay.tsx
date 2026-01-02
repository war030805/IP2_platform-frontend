import {PackageX, X} from "lucide-react";
import {useNavigate} from "react-router";

interface NoGamesOverlayProps {
    onClose: () => void;
    redirectTo?: string;
    redirectLabel?: string;
    title?: string;
    message?: string;
}
export function NoGamesOverlay({
                                   onClose,
                                   redirectTo = "/store",
                                   redirectLabel = "Go to Store",
                                   title = "No games found",
                                   message = "You don’t have any games yet. Browse the store and add some to your library.",
                               }: NoGamesOverlayProps) {

    const navigate = useNavigate();

    const handleRedirect = () => {
        navigate(redirectTo);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            <div className="relative bg-[#0b1220] text-white p-8 rounded-xl shadow-2xl border border-gray-700 w-[90%] max-w-lg animate-fadeIn">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-400 hover:text-white transition"
                    aria-label="Close"
                >
                    <X size={22} />
                </button>

                <div className="flex flex-col items-center gap-4">
                    <PackageX className="text-gray-200 animate-pop" size={80} />

                    <h1 className="text-2xl font-bold">{title}</h1>

                    <p className="text-gray-300 text-center">{message}</p>

                    <div className="mt-2 flex gap-3">
                        <button
                            onClick={onClose}
                            className="px-5 py-2 rounded-lg border border-gray-600 text-gray-200 hover:bg-white/5 transition"
                        >
                            Close
                        </button>

                        <button
                            onClick={handleRedirect}
                            className="px-5 py-2 rounded-lg bg-white text-black font-semibold hover:opacity-90 transition"
                        >
                            {redirectLabel}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}