// src/context/AuthContext.js
import { createContext, useContext, useState } from 'react';

// Create the context
const AuthContext = createContext();

// Create a custom hook to easily use the context
export function useAuth() {
    return useContext(AuthContext);
}

// Create the AuthProvider component
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    // In a real app, you'd call an API. Here we just simulate it.
    const login = (email) => {
        // We just store the email to signify login
        setUser({ email: email });
    };

    const logout = () => {
        setUser(null);
    };

    // The value to be shared with all child components
    const value = {
        user,
        isLoggedIn: !!user, // A handy boolean
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}