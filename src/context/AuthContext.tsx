import { createContext, type ReactNode, useContext, useEffect, useState } from "react";
import { checkIfUserIsLoggedIn } from "@/auth/authUtils.ts";
import keycloak from "@/auth/keycloak.ts";

interface AuthContextType {
    isAuthenticated: boolean;
    isLoading: boolean;
    userId: string | null;
    userEmail: string | null;
    username: string | null;
    token: string | null;
    login: () => Promise<void>;
    logout: () => Promise<void>;
}

interface AuthProviderProps {
    children: ReactNode;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: AuthProviderProps) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true); // Start met true!

    useEffect(() => {
        const initAuth = async () => {
            const loggedIn = checkIfUserIsLoggedIn();

            if (!loggedIn) {
                await keycloak.login();
            } else {
                setIsAuthenticated(true);
            }

            setIsLoading(false);
        };

        initAuth();
    }, []);

    const login = async () => {
        await keycloak.login();
    };

    const logout = async () => {
        await keycloak.logout();
    };


    const value: AuthContextType = {
        isAuthenticated,
        isLoading,
        userId: keycloak.tokenParsed?.sub ?? null,
        userEmail: keycloak.tokenParsed?.email ?? null,
        username: keycloak.tokenParsed?.preferred_username ?? null,
        token: keycloak.token ?? null,
        login,
        logout,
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

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}