import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ShoppingBag, LogOut, User as UserIcon, LayoutDashboard, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const { logout, isAdmin } = useAuth();
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-100 dark:border-gray-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/dashboard" className="flex items-center gap-2 text-[#293b5f] dark:text-white">
                            <ShoppingBag className="h-6 w-6 text-[#349794]" />
                            <span className="font-bold text-xl tracking-tight">Zoubaa Store</span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden sm:flex sm:items-center sm:space-x-4">
                        <Link to="/dashboard" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-[#349794] hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700 transition">
                            Dashboard
                        </Link>
                        {isAdmin && (
                            <Link to="/admin" className="px-3 py-2 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition">
                                Admin Panel
                            </Link>
                        )}
                        <Link to="/profile" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-[#349794] hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700 transition">
                            <UserIcon className="h-5 w-5" />
                        </Link>
                        <button 
                            onClick={handleLogout}
                            className="ml-4 inline-flex items-center px-4 py-2 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-[#293b5f] hover:bg-[#349794] transition-colors focus:outline-none"
                        >
                            <LogOut className="h-4 w-4 mr-2" />
                            Logout
                        </button>
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center sm:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none"
                        >
                            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="sm:hidden bg-white dark:bg-gray-800 border-b dark:border-gray-700"
                    >
                        <div className="pt-2 pb-3 space-y-1">
                            <Link to="/dashboard" className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-[#349794] hover:text-[#349794] dark:text-gray-300 dark:hover:bg-gray-700 transition">
                                <div className="flex items-center gap-2"><LayoutDashboard className="h-4 w-4"/> Dashboard</div>
                            </Link>
                            <Link to="/profile" className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-[#349794] hover:text-[#349794] dark:text-gray-300 dark:hover:bg-gray-700 transition">
                                <div className="flex items-center gap-2"><UserIcon className="h-4 w-4"/> Profile</div>
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="w-full text-left block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-[#293b5f] hover:text-[#293b5f] dark:text-gray-300 dark:hover:bg-gray-700 transition"
                            >
                                <div className="flex items-center gap-2"><LogOut className="h-4 w-4"/> Logout</div>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
