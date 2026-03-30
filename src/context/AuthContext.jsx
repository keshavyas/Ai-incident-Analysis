import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('auth_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email) => { // Simplify to accept matching emails
        const allowedUsers = [
            'test1@indore.com', 'test2@indore.com', 'test3@indore.com', 
            'test4@indore.com', 'test5@indore.com'
        ];
        
        if (allowedUsers.includes(email)) {
            const userData = { email, role: 'USER', id: email, name: email.split('@')[0], tier: 'BASIC' };
            setUser(userData);
            localStorage.setItem('auth_user', JSON.stringify(userData));
            return { success: true };
        }
        if (email === 'admin@indore.com') { // simplified admin
            const adminData = { email, role: 'ADMIN', id: email, name: 'Main Admin', tier: 'ENTERPRISE' };
            setUser(adminData);
            localStorage.setItem('auth_user', JSON.stringify(adminData));
            return { success: true };
        }
        return { success: false, error: 'Invalid mock user. Try test1@indore.com etc.' };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('auth_user');
    };

    const updateTier = (newTier) => {
        if (!user) return;
        const updated = { ...user, tier: newTier };
        setUser(updated);
        localStorage.setItem('auth_user', JSON.stringify(updated));
    }

    const value = {
        user,
        login,
        logout,
        updateTier,
        isAdmin: user?.role === 'ADMIN',
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
