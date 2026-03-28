import React from 'react';
import { Menu, Bell } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = ({ toggleSidebar }) => {
    const { user } = useAuth();
    
    return (
        <header className="bg-slate-900/50 backdrop-blur-md h-16 border-b border-slate-800 sticky top-0 z-20">
            <div className="flex items-center justify-between h-full px-4 sm:px-6 lg:px-8">
                {/* Mobile Menu Toggle (Left) */}
                <button 
                    onClick={toggleSidebar}
                    className="p-2 rounded-lg text-slate-400 hover:bg-slate-800 lg:hidden transition-colors"
                >
                    <Menu className="w-6 h-6" />
                </button>
                
                {/* Desktop Spacer */}
                <div className="hidden lg:block flex-1"></div>
                
                {/* Right Side User Profile & Notifications */}
                <div className="flex items-center gap-4">
                    <button className="p-2 rounded-full text-slate-400 hover:bg-slate-800 hover:text-white relative transition-colors">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full border-2 border-slate-900"></span>
                    </button>
                    
                    <div className="flex items-center gap-3 border-l border-slate-800 pl-4">
                        <div className="hidden sm:block text-right">
                            <p className="text-sm font-semibold text-slate-200 leading-tight">
                                {user?.username || 'Loading...'}
                            </p>
                            <p className="text-[10px] text-emerald-400 mt-0.5 font-bold tracking-wider uppercase">
                                {user?.role?.replace('ROLE_', '') || 'Guest'}
                            </p>
                        </div>
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-lg border border-slate-700/50">
                            {user?.username ? user.username.charAt(0).toUpperCase() : 'U'}
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
