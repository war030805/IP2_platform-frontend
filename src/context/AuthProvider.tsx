import {type ReactNode, useEffect, useRef, useState} from "react";
import {checkIfUserIsLoggedIn} from "@/auth/authUtils.ts";
import keycloak from "@/auth/keycloak.ts";
import {AuthContext, type AuthContextType} from "@/context/AuthContext.tsx";
import {useNavigate} from "react-router";

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({children}: AuthProviderProps) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isUpdatingToken, setIsUpdatingToken] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const initAuth = async () => {
            const loggedIn = checkIfUserIsLoggedIn();

            if (loggedIn) {
                setIsAuthenticated(true);
            } else{
                setIsAuthenticated(false);
            }

            setIsLoading(false);
        };

        initAuth();
    }, []);

    const intervalId=useRef(0)

    useEffect(() => {
        intervalId.current = window.setInterval(async () => {
            if (!keycloak.authenticated) return;

            setIsUpdatingToken(true);
            try {
                await keycloak.updateToken(30);
            } catch  {
                await keycloak.login();
            } finally {
                setIsUpdatingToken(false);
            }
        }, 10_000);

        return () => window.clearInterval(intervalId.current)
    }, []);

    const login = async () => {
        await keycloak.login();
    };

    const logout = async () => {
        await keycloak.logout();
    };

    const redirectUnauthenticated = () => {
        if(!isAuthenticated){
            navigate("/unauthenticated");
        }
    }


    const value: AuthContextType = {
        isAuthenticated,
        isLoading,
        userId: keycloak.tokenParsed?.sub ?? null,
        userEmail: keycloak.tokenParsed?.email ?? null,
        username: keycloak.tokenParsed?.preferred_username ?? null,
        token: keycloak.token ?? null,
        login,
        logout,
        isUpdatingToken,
        redirectUnauthenticated
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-lg">Loading authentication...</div>
            </div>
        );
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}