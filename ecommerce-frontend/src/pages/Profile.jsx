import React from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, Shield, Calendar } from 'lucide-react';

const Profile = () => {
    const { user } = useAuth();
    
    // Format date securely
    const formattedDate = user?.createdAt 
        ? new Date(user.createdAt).toLocaleDateString()
        : 'Recently';

    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-3xl mx-auto py-8 px-4"
        >
            <div className="bg-white dark:bg-gray-800 shadow-xl rounded-[2rem] overflow-hidden border border-gray-100 dark:border-gray-700">
                {/* Banner */}
                <div className="h-32 bg-gradient-to-r from-[#293b5f] to-[#349794]"></div>
                
                <div className="px-8 pb-8 relative">
                    {/* Avatar Profile */}
                    <div className="absolute -top-16 p-2 bg-white dark:bg-gray-800 rounded-full">
                        <div className="w-28 h-28 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center border-4 border-[#349794]/20">
                            <User className="w-12 h-12 text-[#349794]" />
                        </div>
                    </div>
                    
                    <div className="mt-16 sm:mt-20">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            {user?.name || 'Loading Name...'}
                        </h1>
                        <p className="text-[#349794] font-medium mt-1 flex items-center gap-2">
                            <Shield className="w-4 h-4" />
                            {user?.role || 'USER'} Account
                        </p>
                    </div>

                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50 flex items-start gap-4">
                            <Mail className="w-6 h-6 text-gray-400 mt-1" />
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Email Address</p>
                                <p className="font-medium text-gray-900 dark:text-white">{user?.email || 'N/A'}</p>
                            </div>
                        </div>
                        
                        <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50 flex items-start gap-4">
                            <Calendar className="w-6 h-6 text-gray-400 mt-1" />
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Joined On</p>
                                <p className="font-medium text-gray-900 dark:text-white">{formattedDate}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Profile;
