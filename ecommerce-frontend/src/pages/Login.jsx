import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/layout/AuthLayout';
import InputField from '../components/ui/InputField';
import Button from '../components/ui/Button';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const validate = () => {
        const newErrors = {};
        if (!formData.email) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email address';
        
        if (!formData.password) newErrors.password = 'Password is required';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        
        setIsLoading(true);
        const success = await login(formData.email, formData.password);
        setIsLoading(false);
        
        if (success) {
            navigate('/dashboard');
        }
    };

    return (
        <AuthLayout 
            title="Welcome back" 
            subtitle={
                <>
                    Don't have an account?{' '}
                    <Link to="/register" className="font-semibold text-[#349794] hover:text-[#293b5f] transition-colors">
                        Sign up for free
                    </Link>
                </>
            }
        >
            <form onSubmit={handleSubmit} className="space-y-6">
                <InputField
                    label="Email address"
                    type="email"
                    icon={Mail}
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    error={errors.email}
                />
                
                <div className="space-y-1">
                    <InputField
                        label="Password"
                        type="password"
                        icon={Lock}
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        error={errors.password}
                    />
                    <div className="flex items-center justify-end mt-2">
                        <a href="#" className="text-sm font-medium text-[#349794] hover:text-[#293b5f]">
                            Forgot password?
                        </a>
                    </div>
                </div>

                <Button type="submit" isLoading={isLoading}>
                    Sign in
                </Button>
            </form>
        </AuthLayout>
    );
};

export default Login;
