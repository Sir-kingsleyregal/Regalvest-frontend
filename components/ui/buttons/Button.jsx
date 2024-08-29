import React from 'react';

const Button = ({ type, disabled, onClick, color, bg, className, children, loading, ...rest }) => {
    
    const buttonClasses = `disabled:opacity-65 disabled:cursor-not-allowed py-2 px-4 cursor-pointer transition ease-in-out text-xs ${color} ${bg} rounded-lg ring-0 hover:ring-0 hover:opacity-90 ${className} flex items-center justify-center gap-x-2`;

    return (
        <button
            type={type}
            className={buttonClasses}
            onClick={onClick}
            disabled={disabled || loading} 
            {...rest}
        >
            {children}
        </button>
    );
};

export default Button;
