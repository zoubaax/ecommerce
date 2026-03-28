import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User as UserIcon, Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/layout/AuthLayout';
import InputField from '../components/ui/InputField';
import Button from '../components/ui/Button';

const Register = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const validate = () => {
        const newErrors = {};
        if (!formData.name) newErrors.name = 'Full name is required';
        if (!formData.email) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email address';
        
        if (!formData.password) newErrors.password = 'Password is required';
        else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        
        setIsLoading(true);
        const success = await register(formData.name, formData.email, formData.password);
        setIsLoading(false);
        
        if (success) {
            navigate('/dashboard');
        }
    };

    return (
        <AuthLayout 
            title="Create an account" 
            subtitle={
                <>
                    Already have an account?{' '}
                    <Link to="/login" className="font-semibold text-[#349794] hover:text-[#293b5f] transition-colors">
                        Sign in here
                    </Link>
                </>
            }
        >
            <form onSubmit={handleSubmit} className="space-y-6">
                <InputField
                    label="Full name"
                    type="text"
                    icon={UserIcon}
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    error={errors.name}
                />
                
                <InputField
                    label="Email address"
                    type="email"
                    icon={Mail}
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    error={errors.email}
                />
                
                <InputField
                    label="Password"
                    type="password"
                    icon={Lock}
                    placeholder="Create a password (min 6 chars)"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    error={errors.password}
                />

                <Button type="submit" isLoading={isLoading}>
                    Register
                </Button>
            </form>
        </AuthLayout>
    );
};

export default Register;
