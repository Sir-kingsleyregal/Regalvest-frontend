import React from 'react';
import Image from 'next/image';

const ButtonTwo = ({ children, className }) => {
    return (
        <button className={`btn ${className} py-2.5 rounded-xl pr-3 text-white pl-4 flex items-center gap-x-0.5 text-xs tracking-tight}`}>
            {children}
            <Image src='/images/button.svg' width={20} height={20} />
        </button>
    );
};

export default ButtonTwo;
