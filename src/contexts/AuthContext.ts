import { createContext } from 'react';
import type UserLogin from '../models/UserLogin';

interface AuthContextProps {
    user: UserLogin;
    handleLogout(): void;
    handleLogin(user: UserLogin) : Promise<void>;
    isLoading: boolean;
}

export const AuthContext = createContext<AuthContextProps>({} as AuthContextProps);

