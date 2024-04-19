import React from 'react'
import Link from 'next/link';

const SidebarLink = ({ href, icon, text, isActive, onClick }) => {

    const handleClick = () => {
        if (onClick) {
            onClick();
        }
    };

    return (
        <Link href={href} className={`text-sm my-0 flex items-center whitespace-nowrap rounded-lg px-2 text-white tracking-tight transition-all mb-1 ${isActive ? 'active' : ''}`} onClick={handleClick}>
            <div className="stroke-none text-lg flex items-center justify-center p-2.5 text-center">
                {icon}
            </div>
            <span className="ml-1 duration-300 opacity-100 pointer-events-none text-xs sm:text-sm ease-soft">{text}</span>
        </Link>
    )
};

export default SidebarLink