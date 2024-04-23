import React from 'react';

const Button = ({ type, disabled, onClick, color, bg, className, children, loading, ...rest }) => {
    const buttonClasses = `disabled:opacity-65 disabled:cursor-not-allowed py-2 font-medium px-4 cursor-pointer transition ease-in-out text-xs ${color} ${bg} rounded-lg ring-0 hover:ring-0 hover:opacity-90 flex ${className} items-center justify-center`;

    return (
        <button
            type={type}
            className={buttonClasses}
            onClick={onClick}
            disabled={disabled || loading} 
            {...rest}
        >
            <span>{children}</span>
        </button>
    );
};

export default Button;
