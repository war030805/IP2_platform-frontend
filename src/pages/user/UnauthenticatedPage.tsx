import {ArrowRight, Lock} from "lucide-react";
import {useAuth} from "@/hooks/auth/useAuth.ts";
import {useNavigate} from "react-router";

export function UnauthenticatedPage() {
    const {login, isAuthenticated} = useAuth();
    const navigate = useNavigate();

    if(isAuthenticated) navigate("/store");

    return (
        <div className="p-12 w-175 mx-auto flex flex-col items-center justify-center bg-slate-700/40 rounded-lg border-1 border-slate-500/40">
            <div className="p-4 bg-gradient-to-br from-purple-800 via-purple-500 to-blue-800 rounded-xl drop-shadow-md drop-shadow-purple-500/40">
                <Lock size={64} />
            </div>
            <p className="mt-6 text-[2em] font-bold">Authentication required</p>
            <p className="text-lg text-gray-500 font-bold">Please login or register to continue</p>
            <p className="mt-4 text-center text-gray-500">You need to be signed in to access this feature. Click the button bellow to login with your existing account or create a new one.</p>
            <button
                onClick={() => login()}
                className="mt-8 flex gap-2 px-8 py-4 text-xl bg-gradient-to-r from-purple-800 font-bold via-purple-500 to-blue-800 rounded-lg shadow-xl shadow-purple-500/30 cursor-pointer hover:shadow-lg hover:scale-95 transition duration-400">
                Login or Register
                <ArrowRight />
            </button>
        </div>
    )
}