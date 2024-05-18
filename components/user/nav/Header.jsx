'use client'
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { ArrowRightIcon, ChevronDownIcon } from "@heroicons/react/24/solid";
import MobileNav from "./MobileNav";
import ProductMegaMenu from "./ProductMegaMenu";

const Header = () => {

    const [open, setOpen] = useState(false)

    const [isMegaMenuVisible, setMegaMenuVisible] = useState(false);
    const megaMenuRef = useRef(null);

    // Close the mega menu when clicking outside of it
    const handleClickOutside = (event) => {
        if (megaMenuRef.current && !megaMenuRef.current.contains(event.target)) {
            setMegaMenuVisible(false);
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

    const handleMegaMenuOpen = () => {
        setMegaMenuVisible(!isMegaMenuVisible);
    };

    return (
        <div className="relative">

            <header className="py-4 bg-grayColor">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <nav className="relative z-50 flex justify-between">

                        <div className="flex items-center lg:gap-x-24">

                            <Link href="/">
                                <Image
                                    src='/images/logo.svg'
                                    width={120}
                                    height={120}
                                    alt="Logo"
                                    className="h-full max-w-full transition-all duration-200 ease-soft-in-out max-h-8 " />
                            </Link>

                            <div className="hidden lg:flex lg:gap-x-2 text-xs font-medium">

                                <Link onMouseEnter={handleMegaMenuOpen} className="flex items-center gap-x-1 rounded-lg px-2 py-1 text-blue hover:text-blue/80" href="javascript:void(0)" >
                                    <span>Products</span>
                                    <ChevronDownIcon className="w-4 h-4" />
                                </Link>

                                <Link className="inline-block rounded-lg px-2 py-1 text-blue hover:text-blue/80" href="#features" >
                                    About us
                                </Link>

                                <Link className="inline-block rounded-lg px-2 py-1 text-blue hover:text-blue/80" href="#features" >
                                    News
                                </Link>

                                <Link className="inline-block rounded-lg px-2 py-1 text-blue hover:text-blue/80" href="#features" >
                                    FAQs
                                </Link>

                                <Link className="inline-block rounded-lg px-2 py-1 text-blue hover:text-blue/80" href="#features" >
                                    Contact
                                </Link>

                            </div>

                        </div>

                        <div className="flex items-center gap-x-3 shrink-0">

                            <Link href='/auth/signin'>
                                <button
                                    type="button"
                                    className="p-0.5 cursor-pointer transition ease-in-out text-xs rounded-full ring-0 hover:ring-0 pl-3 hover:opacity-90 flex items-center border border-blue/30"
                                >
                                    <span className="pr-2.5 text-xs">Sign in</span>
                                    <div className='rounded-full bg-success p-2'>
                                        <ArrowRightIcon className='h-4 w-4 text-white' />
                                    </div>
                                </button>
                            </Link>

                            <div className="hidden lg:block">
                                <Link href='/auth/signup'>
                                    <button
                                        type="button"
                                        className="p-0.5 cursor-pointer transition ease-in-out text-xs rounded-full ring-0 hover:ring-0 pl-3 hover:opacity-90 flex items-center btn-blue"
                                    >
                                        <span className="pr-2.5 text-xs">Create an account</span>
                                        <div className='rounded-full bg-white p-2'>
                                            <ArrowRightIcon className='h-4 w-4 text-blue' />
                                        </div>
                                    </button>
                                </Link>
                            </div>

                            <div className="-mr-1 lg:hidden">
                                <button
                                    className="relative z-10 flex h-8 w-8 items-center justify-center"
                                    onClick={() => setOpen(true)}
                                    type="button"
                                >
                                    <svg
                                        aria-hidden="true"
                                        className="h-3.5 w-3.5 overflow-visible stroke-slate-700"
                                        fill="none"
                                        stroke-width="2"
                                        stroke-linecap="round"
                                    >
                                        <path
                                            d="M0 1H14M0 7H14M0 13H14"
                                            className="origin-center transition"
                                        ></path>
                                        <path
                                            d="M2 2L12 12M12 2L2 12"
                                            className="origin-center transition scale-90 opacity-0"
                                        ></path>
                                    </svg>
                                </button>
                            </div>

                        </div>

                    </nav>

                </div>

            </header>

            <MobileNav open={open} setOpen={setOpen} />

            <div ref={megaMenuRef}>
                <ProductMegaMenu open={isMegaMenuVisible} />
            </div>

        </div>
    );
};

export default Header;
