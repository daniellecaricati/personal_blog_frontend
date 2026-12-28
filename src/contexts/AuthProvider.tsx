import { type ReactNode, useState } from 'react';
import type UserLogin from '../models/UserLogin';
import { login } from '../services/Service';
import { AuthContext } from './AuthContext';
import { ToastAlert } from '../utils/ToastAlert';

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<UserLogin>({
        id: 0,
        name: '',
        username: '',
        password: '',
        photo: '',
        token: '',
    });

    const [isLoading, setIsLoading] = useState<boolean>(false);

    async function handleLogin(userLogin: UserLogin) {
        setIsLoading(true);
        try {
            await login('/users/login', userLogin, setUser);
            ToastAlert('User successfully authenticated!', 'success');
        } catch (error) {
            console.error('Error logging in:', error);
            ToastAlert('User data is inconsistent or invalid credentials!', 'error');
        }
        setIsLoading(false);
    }

    function handleLogout() {
        setUser({
            id: 0,
            name: '',
            username: '',
            password: '',
            photo: '',
            token: '',
        });
    }

    return (
        <AuthContext.Provider value={{user, handleLogin, handleLogout, isLoading}}>
        {children}
        </AuthContext.Provider>
    )
}