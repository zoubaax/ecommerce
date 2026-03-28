import React from 'react';

const InputField = React.forwardRef(({ label, icon: Icon, error, className = '', ...props }, ref) => {
    return (
        <div className={`space-y-1 ${className}`}>
            {label && <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">{label}</label>}
            <div className="relative rounded-2xl shadow-sm">
                {Icon && (
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Icon className="h-5 w-5 text-gray-400" aria-hidden="true" />
                    </div>
                )}
                <input
                    ref={ref}
                    className={`block w-full rounded-2xl sm:text-sm py-3 transition-colors duration-200 bg-white dark:bg-gray-800 dark:text-gray-100 border ${
                        error 
                            ? 'border-red-300 text-red-900 placeholder-red-300 focus:outline-none focus:ring-red-500 focus:border-red-500' 
                            : 'border-gray-300 focus:ring-[#349794] focus:border-[#349794] dark:border-gray-600 dark:focus:ring-[#349794]'
                    } ${Icon ? 'pl-11 pr-4' : 'px-4'}`}
                    {...props}
                />
            </div>
            {error && (
                <p className="text-sm text-red-600 mt-1">{error}</p>
            )}
        </div>
    );
});

InputField.displayName = 'InputField';

export default InputField;
