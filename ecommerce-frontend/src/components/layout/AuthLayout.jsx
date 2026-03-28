import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

const AuthLayout = ({ children, title, subtitle }) => {
    return (
        <div className="min-h-screen flex bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
            {/* Left Side: Gradient Branding */}
            <div className="hidden lg:flex lg:flex-col lg:w-1/2 bg-gradient-to-br from-[#349794] to-[#293b5f] text-white p-12 justify-between">
                <div>
                    <div className="flex items-center gap-3">
                        <ShoppingBag className="w-8 h-8" />
                        <span className="text-2xl font-bold tracking-tight">Zoubaa Store</span>
                    </div>
                </div>
                
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-md"
                >
                    <h1 className="text-4xl font-extrabold mb-6 leading-tight">
                        The ultimate shopping experience awaits.
                    </h1>
                    <p className="text-lg text-teal-100/80">
                        Join thousands of users discovering premium products daily.
                    </p>
                </motion.div>
                
                <div className="text-sm text-teal-200">
                    &copy; {new Date().getFullYear()} Zoubaa Store. All rights reserved.
                </div>
            </div>

            {/* Right Side: Form Content */}
            <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:flex-none lg:w-1/2 xl:px-24">
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mx-auto w-full max-w-sm lg:max-w-md space-y-8"
                >
                    <div className="text-center lg:text-left">
                        <div className="flex justify-center lg:hidden mb-6 text-[#349794]">
                            <ShoppingBag className="w-12 h-12" />
                        </div>
                        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                            {title}
                        </h2>
                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                            {subtitle}
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 py-8 px-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] rounded-[2rem] sm:px-10 border border-gray-100 dark:border-gray-700">
                        {children}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default AuthLayout;
