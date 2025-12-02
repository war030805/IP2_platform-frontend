import {useUser} from "@/hooks/user/useUser.ts";
import keycloak from "@/auth/keycloak.ts";

export function ProfilePicture(){
    const sub = keycloak.tokenParsed?.sub ?? "";
    const { user } = useUser(sub);

    return(
        <div className="flex items-center justify-center size-[6em] rounded-full grow-0 shrink-0 bg-gradient-to-br from-sky-400 to-purple-700">
            <p className="text-white text-2xl">{user?.username.substring(0,2).toUpperCase()}</p>
        </div>
    )
}