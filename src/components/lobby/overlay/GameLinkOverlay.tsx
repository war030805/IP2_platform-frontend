import {ExternalLink, XCircle} from "lucide-react";

interface GameLinkOverlayProps {
    gameUrl: string;
    title?: string;
    message?: string;
    onClose: () => void;
}

export function GameLinkOverlay({
                                    gameUrl,
                                    title = "Your browser blocked the game",
                                    message = "Click the button below to open the game in a new tab anyway.",
                                    onClose,
                                }: GameLinkOverlayProps) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
                className="relative bg-[#0b1220] text-white p-8 rounded-xl shadow-2xl border border-gray-700 w-[90%] max-w-lg animate-fadeIn"
            >
                <div className="flex flex-col items-center gap-4">
                    <div className="flex items-center gap-2 text-red-300">
                        <XCircle className="w-8 h-8" />
                        <span className="text-sm uppercase tracking-wide">
                            Pop-up blocked
                        </span>
                    </div>

                    <h1 className="text-2xl font-bold text-center">
                        {title}
                    </h1>

                    {message && (
                        <p className="text-gray-300 text-center">
                            {message}
                        </p>
                    )}

                    <div className="flex gap-3 mt-4">
                        <a
                            href={gameUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-indigo-400 bg-indigo-600/80 hover:bg-indigo-600 transition text-sm font-medium"
                            onClick={onClose}
                        >
                            <ExternalLink className="w-4 h-4" />
                            Open game
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}