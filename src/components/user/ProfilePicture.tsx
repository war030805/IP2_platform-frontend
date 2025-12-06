import {useUser} from "@/hooks/user/useUser.ts";
import {useAuth} from "@/context/AuthContext.tsx";

export function ProfilePicture(){
    const {userId} = useAuth()
    const { user } = useUser(userId!);

    return(
        <div className="flex items-center justify-center size-[6em] rounded-full grow-0 shrink-0 bg-gradient-to-br from-sky-400 to-purple-700">
            <p className="text-white text-2xl">{user?.username.substring(0,2).toUpperCase()}</p>
        </div>
    )
}