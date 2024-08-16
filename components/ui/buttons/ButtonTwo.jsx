import React from 'react';
import Image from 'next/image';

const ButtonTwo = ({ children, className }) => {
    return (
        <button className={`btn ${className} py-2 rounded-lg pr-2 text-white pl-3 flex items-center gap-x-0.5 text-[12.5px] tracking-tight}`}>
            {children}
            <Image src='/images/button.svg' width={20} height={20} />
        </button>
    );
};

export default ButtonTwo;
