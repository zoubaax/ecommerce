import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    LayoutDashboard, 
    Users, 
    ShoppingCart, 
    Activity, 
    TrendingUp, 
    TrendingDown, 
    Package, 
    Clock, 
    ArrowRight,
    DollarSign,
    Star,
    Target,
    Zap,
    Calendar,
    CheckCircle,
    AlertCircle,
    MoreHorizontal,
    ChevronRight,
    BarChart3,
    PieChart,
    LineChart,
    RefreshCw
} from 'lucide-react';

// Stat Card Component
const StatCard = ({ stat, index }) => {
    const Icon = stat.icon;
    const isPositive = stat.trend >= 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all group"
        >
            <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-xl">
                    <Icon className="w-6 h-6 text-blue-400" />
                </div>
                <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                    isPositive 
                        ? 'bg-emerald-500/10 text-emerald-400' 
                        : 'bg-red-500/10 text-red-400'
                }`}>
                    {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    <span>{Math.abs(stat.trend)}%</span>
                </div>
            </div>
            
            <div>
                <p className="text-sm font-medium text-slate-400 mb-1">{stat.title}</p>
                <p className="text-3xl font-bold text-white">
                    {stat.prefix}{stat.value}{stat.suffix}
                </p>
            </div>
            
            <p className="text-xs text-slate-500 mt-3">
                vs last month
            </p>
        </motion.div>
    );
};

// Order Card Component
const OrderCard = ({ order, index, getStatusColor, onOrderClick }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="p-4 hover:bg-slate-800/30 transition-colors group cursor-pointer border-b border-slate-800"
            onClick={() => onOrderClick(order)}
        >
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/10 to-indigo-500/10 flex items-center justify-center">
                        <Package className="w-5 h-5 text-blue-400" />
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                            <p className="font-semibold text-white">Order #{order.id}</p>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                                {order.status}
                            </span>
                        </div>
                        <p className="text-sm text-slate-400">{order.customer}</p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="font-semibold text-white">{order.amount}</p>
                    <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                        <Clock className="w-3 h-3" />
                        <span>{order.time}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const Dashboard = () => {
    const { user } = useAuth();
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showOrderDetail, setShowOrderDetail] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [timeRange, setTimeRange] = useState('week');

    const stats = [
        { id: 'stat-1', title: "Total Revenue", value: "45,231", icon: DollarSign, trend: 12.5, prefix: "$", suffix: "", color: "blue" },
        { id: 'stat-2', title: "Active Users", value: "2,314", icon: Users, trend: 5.2, prefix: "", suffix: "", color: "emerald" },
        { id: 'stat-3', title: "New Orders", value: "342", icon: ShoppingCart, trend: -2.4, prefix: "", suffix: "", color: "amber" },
        { id: 'stat-4', title: "Conversion Rate", value: "3.8", icon: LayoutDashboard, trend: 1.2, prefix: "", suffix: "%", color: "purple" },
    ];

    const recentActivities = [
        { id: 1001, status: "shipped", time: "2 hours ago", customer: "John Doe", amount: "$129.99", items: 3, tracking: "TRK123456" },
        { id: 1002, status: "delivered", time: "5 hours ago", customer: "Jane Smith", amount: "$89.99", items: 2, tracking: "TRK123457" },
        { id: 1003, status: "processing", time: "8 hours ago", customer: "Mike Johnson", amount: "$249.99", items: 4, tracking: "TRK123458" },
        { id: 1004, status: "confirmed", time: "12 hours ago", customer: "Sarah Williams", amount: "$59.99", items: 1, tracking: "TRK123459" },
        { id: 1005, status: "shipped", time: "1 day ago", customer: "David Brown", amount: "$199.99", items: 2, tracking: "TRK123460" },
        { id: 1006, status: "delivered", time: "1 day ago", customer: "Emily Davis", amount: "$349.99", items: 5, tracking: "TRK123461" },
    ];

    const getStatusColor = (status) => {
        const colors = {
            shipped: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
            delivered: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
            processing: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
            confirmed: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
        };
        return colors[status] || 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    };

    const handleOrderClick = (order) => {
        setSelectedOrder(order);
        setShowOrderDetail(true);
    };

    const handleRefresh = async () => {
        setRefreshing(true);
        setTimeout(() => setRefreshing(false), 1000);
    };

    const totalRevenue = 45231;
    const totalOrders = 342;
    const completedOrders = 298;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
            <div className="p-6 md:p-8">
                {/* Welcome Section */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                                Welcome back, <span className="text-blue-400">{user?.username || 'User'}</span>!
                            </h1>
                            <p className="text-slate-400 mt-2">
                                Here's what's happening with your business today.
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            {/* Time Range Selector */}
                            <div className="flex bg-slate-900/50 border border-slate-800 rounded-xl p-1">
                                {['day', 'week', 'month'].map((range) => (
                                    <button
                                        key={range}
                                        onClick={() => setTimeRange(range)}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                                            timeRange === range 
                                                ? 'bg-blue-600 text-white' 
                                                : 'text-slate-400 hover:text-white'
                                        }`}
                                    >
                                        {range.charAt(0).toUpperCase() + range.slice(1)}
                                    </button>
                                ))}
                            </div>
                            
                            {/* Refresh Button */}
                            <button 
                                onClick={handleRefresh}
                                className={`p-2 rounded-xl bg-slate-900/50 border border-slate-800 text-slate-400 hover:text-white transition-all ${
                                    refreshing ? 'animate-spin' : ''
                                }`}
                            >
                                <RefreshCw size={18} />
                            </button>
                            
                            {/* Status Indicator */}
                            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                                <span className="text-sm text-emerald-400">Live</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, index) => (
                        <StatCard
                            key={stat.id}
                            stat={stat}
                            index={index}
                        />
                    ))}
                </div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Recent Orders */}
                    <div className="lg:col-span-2 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl overflow-hidden">
                        <div className="p-6 border-b border-slate-800">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-blue-500/10 rounded-lg">
                                        <Package className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <h2 className="text-xl font-bold text-white">Recent Orders</h2>
                                </div>
                                <button className="text-sm text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1 transition-colors">
                                    View All
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                        
                        <div className="divide-y divide-slate-800">
                            {recentActivities.map((order, index) => (
                                <OrderCard
                                    key={order.id}
                                    order={order}
                                    index={index}
                                    getStatusColor={getStatusColor}
                                    onOrderClick={handleOrderClick}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Quick Stats & Insights */}
                    <div className="space-y-6">
                        {/* Performance Overview */}
                        <div className="bg-gradient-to-br from-blue-500/10 via-indigo-500/10 to-purple-500/10 rounded-2xl p-6 border border-blue-500/20">
                            <div className="flex items-center gap-2 mb-4">
                                <Target className="w-5 h-5 text-blue-400" />
                                <h3 className="text-lg font-bold text-white">Performance Overview</h3>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="text-slate-400">Monthly Goal</span>
                                        <span className="font-medium text-white">78%</span>
                                    </div>
                                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: '78%' }}
                                            transition={{ duration: 1, delay: 0.5 }}
                                            className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="text-slate-400">Customer Satisfaction</span>
                                        <span className="font-medium text-white">94%</span>
                                    </div>
                                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: '94%' }}
                                            transition={{ duration: 1, delay: 0.6 }}
                                            className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
                                        />
                                    </div>
                                </div>
                            </div>
                            
                            <div className="mt-6 pt-4 border-t border-slate-800">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm text-slate-400">Total Orders This Month</span>
                                    <span className="text-2xl font-bold text-white">{totalOrders}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-400">Completed Orders</span>
                                    <span className="text-lg font-semibold text-emerald-400">{completedOrders}</span>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6">
                            <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
                            <div className="space-y-3">
                                {[
                                    { label: "Create New Order", icon: ShoppingCart, color: "blue" },
                                    { label: "View Analytics", icon: BarChart3, color: "purple" },
                                    { label: "Manage Products", icon: Package, color: "emerald" },
                                    { label: "Generate Report", icon: PieChart, color: "amber" }
                                ].map((action, idx) => (
                                    <motion.button
                                        key={idx}
                                        whileHover={{ x: 5 }}
                                        className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition-all group"
                                    >
                                        <div className="flex items-center gap-3">
                                            <action.icon className={`w-4 h-4 text-${action.color}-400`} />
                                            <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
                                                {action.label}
                                            </span>
                                        </div>
                                        <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
                                    </motion.button>
                                ))}
                            </div>
                        </div>

                        {/* Activity Summary */}
                        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <Activity className="w-4 h-4 text-blue-400" />
                                    <h3 className="text-sm font-semibold text-white">Recent Activity</h3>
                                </div>
                                <span className="text-[10px] text-slate-500">Last 24 hours</span>
                            </div>
                            <div className="space-y-3">
                                {[
                                    { text: "New order #1005 received", time: "5 min ago", icon: CheckCircle, color: "emerald" },
                                    { text: "Order #1003 shipped", time: "1 hour ago", icon: Package, color: "blue" },
                                    { text: "Customer support ticket resolved", time: "3 hours ago", icon: Star, color: "amber" },
                                    { text: "Inventory update completed", time: "5 hours ago", icon: RefreshCw, color: "purple" }
                                ].map((activity, idx) => (
                                    <div key={idx} className="flex items-start gap-3">
                                        <div className={`p-1.5 rounded-lg bg-${activity.color}-500/10 mt-0.5`}>
                                            <activity.icon className={`w-3 h-3 text-${activity.color}-400`} />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-xs text-slate-300">{activity.text}</p>
                                            <p className="text-[10px] text-slate-500 mt-1">{activity.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Order Detail Modal */}
                <AnimatePresence>
                    {showOrderDetail && selectedOrder && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 flex items-center justify-center p-4"
                            onClick={() => setShowOrderDetail(false)}
                        >
                            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
                            <motion.div
                                initial={{ scale: 0.95, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.95, opacity: 0 }}
                                className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden"
                                onClick={e => e.stopPropagation()}
                            >
                                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-indigo-600" />
                                
                                <div className="p-6 border-b border-slate-800">
                                    <div className="flex items-center justify-between">
                                        <h2 className="text-xl font-bold text-white">Order Details</h2>
                                        <button 
                                            onClick={() => setShowOrderDetail(false)}
                                            className="text-slate-400 hover:text-white transition-colors"
                                        >
                                            <MoreHorizontal className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                                
                                <div className="p-6 space-y-4">
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Order ID</span>
                                        <span className="font-mono text-white">#{selectedOrder.id}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Status</span>
                                        <span className={`px-2 py-1 rounded-lg text-xs font-medium ${getStatusColor(selectedOrder.status)}`}>
                                            {selectedOrder.status.toUpperCase()}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Customer</span>
                                        <span className="text-white">{selectedOrder.customer}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Amount</span>
                                        <span className="text-xl font-bold text-white">{selectedOrder.amount}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Items</span>
                                        <span className="text-white">{selectedOrder.items} items</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Tracking</span>
                                        <span className="text-xs text-blue-400">{selectedOrder.tracking}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Placed</span>
                                        <span className="text-slate-300">{selectedOrder.time}</span>
                                    </div>
                                </div>
                                
                                <div className="p-6 border-t border-slate-800">
                                    <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-xl hover:shadow-lg transition-all">
                                        Track Order
                                    </button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Dashboard;