import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Account } from '../types/types';

// User type without password_hash for security
type SafeUser = Omit<Account, 'password_hash'>;

interface AuthContextType {
    user: SafeUser | null;
    isAuthenticated: boolean;
    login: (userData: SafeUser) => void;
    logout: () => void;
    updateUser: (userData: Partial<SafeUser>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<SafeUser | null>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('User');
        const storedToken = localStorage.getItem('AccessToken');
        
        if (storedUser && storedToken && storedUser !== 'undefined' && storedUser !== 'null') {
            try {
                const parsedUser = JSON.parse(storedUser);
                setUser(parsedUser);
            } catch (error) {
                localStorage.removeItem('User');
                localStorage.removeItem('AccessToken');
            }
        }
    }, []);

    const login = (loginResponse: any) => {
        // Backend returns: {access_token: "...", user: {...}}
        const userData = loginResponse.user;
        const token = loginResponse.access_token;

        setUser(userData);

        localStorage.setItem('User', JSON.stringify(userData));

        if (token) {
            localStorage.setItem('AccessToken', token);
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('User');
        localStorage.removeItem('AccessToken');
    };

    const updateUser = (userData: Partial<SafeUser>) => {
        if (user) {
            const updatedUser = { ...user, ...userData };
            setUser(updatedUser);
            localStorage.setItem('User', JSON.stringify(updatedUser));
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user,
                login,
                logout,
                updateUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
