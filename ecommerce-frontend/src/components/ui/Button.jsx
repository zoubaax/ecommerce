import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

const Button = ({ children, isLoading, className = '', variant = 'primary', ...props }) => {
    const baseStyles = "w-full flex justify-center py-3 px-4 border border-transparent rounded-2xl shadow-sm text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-300";
    
    const variants = {
        primary: "text-white bg-gradient-to-r from-[#293b5f] to-[#349794] hover:opacity-90 focus:ring-[#349794]",
        outline: "text-[#293b5f] bg-white border-[#293b5f] hover:bg-gray-50 focus:ring-[#293b5f]",
        danger: "text-white bg-red-600 hover:bg-red-700 focus:ring-red-500"
    };

    return (
        <motion.button
            whileTap={{ scale: 0.98 }}
            className={`${baseStyles} ${variants[variant]} ${isLoading ? 'opacity-70 cursor-not-allowed' : ''} ${className}`}
            disabled={isLoading}
            {...props}
        >
            {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
                children
            )}
        </motion.button>
    );
};

export default Button;
