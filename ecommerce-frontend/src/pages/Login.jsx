import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ShoppingBag, ArrowRight, Sparkles, Truck, Shield, Gift, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const validate = () => {
        const newErrors = {};
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }
        
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        
        setIsLoading(true);
        setTimeout(async () => {
            const success = await login(formData.email, formData.password);
            setIsLoading(false);
            
            if (success) {
                navigate('/dashboard');
            }
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 flex items-center justify-center p-4">
            <div className="w-full max-w-6xl flex rounded-2xl overflow-hidden shadow-xl bg-white">
                {/* Left Side - Brand Section with Coral/Orange Colors */}
                <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-orange-500 to-amber-600 p-12 flex-col justify-between relative overflow-hidden">
                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full -mr-32 -mt-32"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full -ml-48 -mb-48"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-10">
                        <ShoppingBag className="w-96 h-96 text-white" />
                    </div>
                    
                    <div className="relative z-10">
                        <div className="flex items-center space-x-2">
                            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
                                <ShoppingBag className="h-7 w-7 text-white" />
                            </div>
                            <span className="text-2xl font-bold text-white">ShopEase</span>
                        </div>
                        
                        <div className="mt-12">
                            <div className="flex items-center space-x-2 mb-4">
                                <Sparkles className="h-5 w-5 text-yellow-300" />
                                <span className="text-white/80 text-sm font-medium">Premium Shopping Experience</span>
                            </div>
                            <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
                                Welcome Back to<br />
                                Your Shopping Paradise
                            </h2>
                            <p className="text-white/90 text-lg mb-8 leading-relaxed">
                                Sign in to unlock exclusive deals, track orders, and enjoy a personalized shopping journey.
                            </p>
                            
                            <div className="space-y-4">
                                <div className="flex items-center space-x-3 text-white/90 bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                                    <Truck className="h-4 w-4 text-white" />
                                    <span className="text-sm">Free shipping on orders over $50</span>
                                </div>
                                <div className="flex items-center space-x-3 text-white/90 bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                                    <Shield className="h-4 w-4 text-white" />
                                    <span className="text-sm">30-day money-back guarantee</span>
                                </div>
                                <div className="flex items-center space-x-3 text-white/90 bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                                    <Gift className="h-4 w-4 text-white" />
                                    <span className="text-sm">Exclusive member discounts up to 30%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="relative z-10">
                        <div className="flex items-center space-x-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star key={star} className="w-4 h-4 text-yellow-300 fill-current" />
                            ))}
                            <span className="text-white/80 text-sm ml-2">Trusted by 10,000+ shoppers</span>
                        </div>
                    </div>
                </div>

                {/* Right Side - Login Form */}
                <div className="w-full lg:w-1/2 p-8 md:p-12 overflow-y-auto bg-white">
                    <div className="max-w-md mx-auto">
                        {/* Mobile Logo */}
                        <div className="lg:hidden flex justify-center mb-8">
                            <div className="flex items-center space-x-2">
                                <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-2 rounded-xl">
                                    <ShoppingBag className="h-6 w-6 text-white" />
                                </div>
                                <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                                    ShopEase
                                </span>
                            </div>
                        </div>

                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold text-gray-800 mb-2">
                                Sign In
                            </h1>
                            <p className="text-gray-500">
                                Welcome back! Please enter your details
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Email address
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                    <input
                                        type="email"
                                        placeholder="name@example.com"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className={`w-full pl-10 pr-4 py-3 border ${errors.email ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 focus:ring-orange-500'} rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white`}
                                    />
                                </div>
                                {errors.email && (
                                    <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                                )}
                            </div>
                            
                            <div className="space-y-1">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Password
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        className={`w-full pl-10 pr-12 py-3 border ${errors.password ? 'border-red-300 focus:ring-red-500' : 'border-gray-200 focus:ring-orange-500'} rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="mt-1 text-sm text-red-500">{errors.password}</p>
                                )}
                                
                                <div className="flex items-center justify-between mt-3">
                                    <label className="flex items-center space-x-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={rememberMe}
                                            onChange={(e) => setRememberMe(e.target.checked)}
                                            className="w-4 h-4 text-orange-600 rounded border-gray-300 focus:ring-orange-500"
                                        />
                                        <span className="text-sm text-gray-600">Remember me</span>
                                    </label>
                                    
                                    <Link 
                                        to="/forgot-password" 
                                        className="text-sm font-medium text-orange-600 hover:text-orange-700 transition-colors"
                                    >
                                        Forgot password?
                                    </Link>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white rounded-xl py-3 font-semibold transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
                            >
                                {isLoading ? (
                                    <div className="flex items-center justify-center">
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                        Signing in...
                                    </div>
                                ) : (
                                    <span className="flex items-center justify-center">
                                        Sign in
                                        <ArrowRight className="ml-2 w-4 h-4" />
                                    </span>
                                )}
                            </button>
                        </form>

                        <div className="mt-6 text-center">
                            <p className="text-gray-600">
                                Don't have an account?{' '}
                                <Link 
                                    to="/register" 
                                    className="font-semibold text-orange-600 hover:text-orange-700 transition-colors"
                                >
                                    Sign up for free
                                </Link>
                            </p>
                        </div>



                        {/* Demo Credentials */}
                        {/* <div className="mt-8 p-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl border border-orange-100">
                            <div className="flex items-center justify-center mb-2">
                                <Sparkles className="h-4 w-4 text-orange-500 mr-2" />
                                <p className="text-xs font-medium text-orange-600 text-center">
                                    Demo Credentials
                                </p>
                            </div>
                            <p className="text-xs text-gray-500 text-center">
                                Email: demo@shopease.com<br />
                                Password: demo123
                            </p>
                        </div> */}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;