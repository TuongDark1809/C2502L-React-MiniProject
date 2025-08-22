import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isAdmin, setIsAdmin] = useState(() => {
        const storedValue = localStorage.getItem("isAdmin");
        return storedValue === "true"; 
    });

    useEffect(() => {
        localStorage.setItem("isAdmin", isAdmin);
    }, [isAdmin]);
    return (
        <AuthContext.Provider value={{ isAdmin, setIsAdmin }}>
            {children}
        </AuthContext.Provider>
    );
};