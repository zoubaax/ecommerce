import React from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { LayoutDashboard, Users, ShoppingCart, Activity } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, trend }) => (
    <motion.div 
        whileHover={{ y: -5 }}
        className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
    >
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
            </div>
            <div className="p-3 bg-teal-50 dark:bg-gray-700 rounded-xl">
                <Icon className="w-6 h-6 text-[#349794]" />
            </div>
        </div>
        <div className="mt-4">
            <span className={`text-sm font-medium ${trend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {trend >= 0 ? '+' : ''}{trend}%
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">from last month</span>
        </div>
    </motion.div>
);

const Dashboard = () => {
    const { user } = useAuth();

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4"
        >
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Welcome back, {user?.name || 'User'}!
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                    Here's what's happening with your store today.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Revenue" value="$45,231" icon={Activity} trend={12.5} />
                <StatCard title="Active Users" value="2,314" icon={Users} trend={5.2} />
                <StatCard title="New Orders" value="342" icon={ShoppingCart} trend={-2.4} />
                <StatCard title="Conversion" value="3.8%" icon={LayoutDashboard} trend={1.2} />
            </div>
            
            <div className="mt-8 bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Recent Activity</h2>
                <div className="space-y-4">
                    {[1,2,3].map((i) => (
                        <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50">
                            <div className="w-2 h-2 rounded-full bg-[#349794]"></div>
                            <div>
                                <p className="text-sm font-medium text-gray-900 dark:text-white">Order #{1000 + i} shipped</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">2 hours ago</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default Dashboard;
