import {createContext} from "react";

export interface AuthContextType {
    isAuthenticated: boolean;
    isLoading: boolean;
    userId: string | null;
    userEmail: string | null;
    username: string | null;
    token: string | null;
    login: () => Promise<void>;
    logout: () => Promise<void>;
    isUpdatingToken: boolean;
    redirectUnauthenticated: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);