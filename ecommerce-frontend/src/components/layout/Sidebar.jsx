import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { 
    ShoppingBag, 
    LayoutDashboard, 
    User, 
    Settings, 
    LogOut, 
    Shield, 
    ChevronRight,
    Menu,
    X,
    Zap,
    ChevronLeft
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

// Navigation Item Component
const NavItem = ({ item, isActive, onClick, iconColor, activeBg, activeText }) => {
    const Icon = item.icon;
    const isCurrentActive = isActive(item.path);

    return (
        <NavLink
            to={item.path}
            onClick={onClick}
            className={({ isActive: navActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium 
                transition-all duration-200 group relative
                ${navActive 
                    ? `${activeBg} ${activeText} shadow-sm` 
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                }
            `}
        >
            <div className="flex items-center gap-3 flex-1">
                <Icon className={`w-5 h-5 transition-colors duration-200 ${isCurrentActive ? iconColor : 'text-slate-500 group-hover:text-slate-300'}`} />
                <span className="flex-1">{item.label}</span>
                {isCurrentActive && (
                    <div className="w-1 h-5 bg-blue-500 rounded-full"></div>
                )}
                {item.badge && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        item.badge === 'Pro' 
                            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                            : 'bg-blue-500 text-white'
                    }`}>
                        {item.badge}
                    </span>
                )}
            </div>
        </NavLink>
    );
};

// Admin Item Component
const AdminItem = ({ item, isActive, onClick }) => {
    const Icon = item.icon;
    const isCurrentActive = isActive(item.path);

    return (
        <NavLink
            to={item.path}
            onClick={onClick}
            className={({ isActive: navActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium 
                transition-all duration-200 group
                ${navActive 
                    ? 'bg-red-500/10 text-red-400 shadow-sm' 
                    : 'text-slate-400 hover:bg-red-500/10 hover:text-red-400'
                }
            `}
        >
            <div className="flex items-center gap-3 flex-1">
                <Icon className={`w-5 h-5 transition-colors duration-200 ${isCurrentActive ? 'text-red-400' : 'text-slate-500 group-hover:text-red-400'}`} />
                <span className="flex-1">{item.label}</span>
                {isCurrentActive && (
                    <div className="w-1 h-5 bg-red-500 rounded-full"></div>
                )}
            </div>
        </NavLink>
    );
};

const Sidebar = ({ isOpen, setIsOpen }) => {
    const { logout, isAdmin, user } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    // Define menu items
    const menuItems = [
        { id: 'dashboard', path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', badge: null },
        { id: 'profile', path: '/profile', icon: User, label: 'Profile', badge: null }
    ];

    const adminItems = [
        { id: 'admin', path: '/admin', icon: Shield, label: 'Admin Panel' },
        { id: 'settings', path: '/settings', icon: Settings, label: 'Settings' },
    ];

    const isPathActive = (path) => location.pathname === path;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <>
            {/* Mobile Menu Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed top-4 left-4 z-40 lg:hidden bg-slate-900 border border-slate-800 rounded-lg p-2 text-white"
            >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            
            {/* Mobile Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
                        onClick={() => setIsOpen(false)}
                    />
                )}
            </AnimatePresence>
            
            {/* Sidebar Body */}
            <aside className={`
                fixed top-0 left-0 h-screen w-72 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 
                border-r border-slate-800 z-40 transform transition-transform duration-300 ease-in-out 
                flex flex-col shadow-2xl
                ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-20'}
            `}>
                {/* Brand Logo */}
                <div className={`h-16 flex items-center border-b border-slate-800 px-6 transition-all duration-300 ${!isOpen && 'lg:justify-center lg:px-3'}`}>
                    <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-xl shadow-lg">
                        <ShoppingBag className="h-5 w-5 text-white" />
                    </div>
                    {isOpen && (
                        <motion.span 
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: 'auto' }}
                            className="ml-3 text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent"
                        >
                            SaaSFlow
                        </motion.span>
                    )}
                    <button 
                        onClick={() => setIsOpen(!isOpen)}
                        className={`ml-auto p-1.5 rounded-lg bg-slate-800/50 text-slate-400 hover:text-white transition-all ${!isOpen && 'lg:hidden'}`}
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                </div>
                
                {/* User Info */}
                {isOpen ? (
                    <div className="px-4 py-4 border-b border-slate-800 bg-slate-900/30">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                                <span className="text-white font-bold text-lg">
                                    {user?.username?.charAt(0).toUpperCase() || 'U'}
                                </span>
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-semibold text-white">{user?.username || 'Guest User'}</p>
                                <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                                    <p className="text-xs text-slate-400">{user?.role?.replace('ROLE_', '') || 'Member'}</p>
                                </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-slate-500" />
                        </div>
                    </div>
                ) : (
                    <div className="py-4 flex justify-center border-b border-slate-800">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                            <span className="text-white font-bold text-lg">
                                {user?.username?.charAt(0).toUpperCase() || 'U'}
                            </span>
                        </div>
                    </div>
                )}
                
                {/* Navigation Links */}
                <div className="flex-1 overflow-y-auto py-6 px-3 space-y-6 scrollbar-thin scrollbar-thumb-slate-700">
                    <div>
                        {isOpen && (
                            <div className="px-3 mb-3">
                                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Main Menu</p>
                            </div>
                        )}
                        <div className="space-y-1">
                            {menuItems.map((item) => (
                                <NavItem
                                    key={item.id}
                                    item={item}
                                    isActive={isPathActive}
                                    onClick={() => setIsOpen(false)}
                                    iconColor="text-blue-400"
                                    activeBg="bg-blue-500/10"
                                    activeText="text-blue-400"
                                />
                            ))}
                        </div>
                    </div>
                    
                    {/* Admin Section */}
                    {isAdmin && adminItems.length > 0 && (
                        <div>
                            {isOpen && (
                                <div className="px-3 mb-3">
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Administration</p>
                                </div>
                            )}
                            <div className="space-y-1">
                                {adminItems.map((item) => (
                                    <AdminItem
                                        key={item.id}
                                        item={item}
                                        isActive={isPathActive}
                                        onClick={() => setIsOpen(false)}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
                
                {/* Footer Actions */}
                <div className="p-4 border-t border-slate-800 bg-slate-900/30">
                    {isOpen ? (
                        <>
                            <button 
                                onClick={handleLogout}
                                className="flex w-full items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-200 group"
                            >
                                <LogOut className="w-5 h-5 text-slate-500 group-hover:text-red-400 transition-colors duration-200" />
                                <span>Logout</span>
                            </button>
                            
                            <div className="mt-3 pt-3 border-t border-slate-800">
                                <div className="bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-xl p-3">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Zap className="w-3 h-3 text-blue-400" />
                                        <span className="text-[10px] font-bold text-blue-400">Pro Plan</span>
                                    </div>
                                    <p className="text-[10px] text-slate-400 leading-relaxed">
                                        Get unlimited access to all features
                                    </p>
                                    <button className="mt-2 w-full py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] font-bold rounded-lg hover:shadow-lg transition-all">
                                        Upgrade
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex flex-col items-center gap-3">
                            <button 
                                onClick={handleLogout}
                                className="p-2 rounded-lg bg-slate-800/50 text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all"
                                title="Logout"
                            >
                                <LogOut className="w-5 h-5" />
                            </button>
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                                <Zap className="w-4 h-4 text-white" />
                            </div>
                        </div>
                    )}
                </div>
            </aside>
        </>
    );
};

export default Sidebar;