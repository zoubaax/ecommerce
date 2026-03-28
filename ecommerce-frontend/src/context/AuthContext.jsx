import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token') || null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUserProfile = async () => {
            if (token) {
                try {
                    const response = await api.get('/user/profile');
                    setUser(response.data);
                } catch (error) {
                    console.error("Failed to fetch profile", error);
                    logout(false);
                }
            }
            setLoading(false);
        };
        fetchUserProfile();
    }, [token]);

    const login = async (email, password) => {
        try {
            const response = await api.post('/auth/login', { email, password });
            const jwt = response.data.token;
            setToken(jwt);
            localStorage.setItem('token', jwt);
            toast.success('Welcome back!');
            return true;
        } catch (error) {
            toast.error(error.response?.data?.message || 'Login failed. Please verify credentials.');
            return false;
        }
    };

    const register = async (name, email, password) => {
        try {
            const response = await api.post('/auth/register', { name, email, password });
            const jwt = response.data.token;
            setToken(jwt);
            localStorage.setItem('token', jwt);
            toast.success('Account created successfully!');
            return true;
        } catch (error) {
            let errorMsg = 'Registration failed. Please try again.';
            if (error.response?.data && typeof error.response.data === 'object' && !error.response.data.message) {
                // Formatting structural validation errors if any
                const firstKey = Object.keys(error.response.data)[0];
                if(firstKey !== "status" && firstKey !== "timestamp"){
                    errorMsg = error.response.data[firstKey];
                }
            } else if (error.response?.data?.message) {
                errorMsg = error.response.data.message;
            }
            toast.error(errorMsg);
            return false;
        }
    };

    const logout = (showToast = true) => {
        setToken(null);
        setUser(null);
        localStorage.removeItem('token');
        if (showToast) toast.success('Logged out successfully');
    };

    const value = { 
        user, 
        token, 
        loading, 
        login, 
        register, 
        logout, 
        isAuthenticated: !!token,
        isAdmin: user?.role === 'ADMIN' 
    };

    return <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>;
};
