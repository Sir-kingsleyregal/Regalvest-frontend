import React, { useEffect, useRef, useState } from 'react'
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';
import { signOut } from 'next-auth/react';

const ProfileDropdown = () => {

    const [open, setOpen] = useState(false);

    const toggleDropdown = () => {
        setOpen(!open);
    };

    // USE REF AND OUTSIDE CLICK
    const profileMenu = useRef(null);

    const handleClickOutside = (event) => {
        if (profileMenu.current && !profileMenu.current.contains(event.target)) {
            setOpen(false);
        }
    };

    useEffect(() => {
        // Add event listener to detect clicks outside of the mega menu
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            // Remove the event listener when the component unmounts
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const closeDropdown = () => {
        setTimeout(() => {
            setOpen(false);
        }, 300);
    };

    return (
        <div ref={profileMenu} className="relative inline-flex">

            <div onClick={toggleDropdown} className="flex items-center gap-x-1 bg-white border border-gray-300 py-1.5 px-2 rounded-xl text-black cursor-pointer w-full">

                <img className="inline-block h-[1.5rem] w-[1.5rem] object-cover mb-0 pb-0 rounded-full" src='https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=facearea&facepad=2&w=320&h=320&q=80' alt="Image Description" />

                <div className='hidden lg:block'>
                    <p className='pb-0 font-medium text-xs 2xl:text-sm tracking-tight capitalize'> John Doe </p>
                </div>

                <div className="hidden sm:block">
                    {open ? (
                        <ChevronUpIcon className="h-3.5 w-3.5 text-black" />
                    ) : (
                        <ChevronDownIcon className="h-3.5 w-3.5 text-black" />
                    )}
                </div>

            </div>

            <div className={`z-10 duration-300 ${open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 pointer-events-none -translate-y-2'}  right-1 top-12 bg-white rounded-lg text-xs shadow min-w-52 absolute py-4`}>

                <div className="px-4 space-y-3">

                    <Link onClick={closeDropdown} href="settings" class="block w-full cursor-pointer">
                        Account Settings
                    </Link>

                    <Link onClick={closeDropdown} href="#" class="block w-full cursor-pointer">
                        Help Desk
                    </Link>

                    <Link href="javascript:void(0)"  onClick={async () => await signOut()}class="block w-full cursor-pointer">
                        Sign Out
                    </Link>

                </div>

            </div>

        </div>
    )
}

export default ProfileDropdown