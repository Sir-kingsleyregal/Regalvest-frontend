'use client'
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { ArrowRightIcon, ChevronDownIcon } from "@heroicons/react/24/solid";
import MobileNav from "./mobile/MobileNav";
import ProductMegaMenu from "./megamenu/ProductMegaMenu";
import CountryDropdown from "../CountryDropdown";
import LanguageDropdown from "../Language";
import ButtonTwo from "@/components/ui/buttons/ButtonTwo";
import { useClickOutside } from "@/lib";
import CompanyMegaMenu from "./megamenu/CompanyMegaMenu";


const Header = () => {

    const [open, setOpen] = useState(false)

    const [isMegaMenuVisible, setMegaMenuVisible] = useState(false);
    const [isCompanyMenuVisible, setCompanyMenuVisible] = useState(false);

    const megaMenuRef = useRef(null);
    const companyMenuRef = useRef(null);

    useClickOutside(megaMenuRef, () => setMegaMenuVisible(false));
    useClickOutside(companyMenuRef, () => setCompanyMenuVisible(false));

    const handleMegaMenuOpen = () => {
        setMegaMenuVisible(true);
        setCompanyMenuVisible(false);
    };

    const handleCompanyMenuOpen = () => {
        setCompanyMenuVisible(true);
        setMegaMenuVisible(false);
    };

    return (
        <div className="relative">

            <header className="py-5 bg-grayColor">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <nav className="relative z-50 flex justify-between">

                        <div className="flex items-center lg:gap-x-10 xl:gap-x-24">

                            <Link href="/">
                                <Image
                                    src='/images/logo.svg'
                                    width={120}
                                    height={120}
                                    alt="Logo"
                                    className="h-full max-w-full transition-all duration-200 ease-soft-in-out max-h-8 " />
                            </Link>

                            <div className="hidden lg:flex lg:gap-x-4 xl:gap-x-6 text-xs font-medium">

                                <Link onMouseEnter={handleMegaMenuOpen} className="flex items-center gap-x-1 text-black hover:text-black/80" href="javascript:void(0)" >
                                    <span>Products</span>
                                    <ChevronDownIcon className="w-3.5 h-3.5" />
                                </Link>

                                <Link onMouseEnter={handleCompanyMenuOpen} className="flex items-center gap-x-1 text-black hover:text-black/80" href="javascript:void(0)" >
                                    <span>Company</span>
                                    <ChevronDownIcon className="w-3.5 h-3.5" />
                                </Link>

                                <Link className="inline-block text-black hover:text-black/80" href="/learn" >
                                    Learn
                                </Link>

                                <Link className="inline-block text-black hover:text-black/80" href="/news" >
                                    Business
                                </Link>

                                <Link className="inline-block text-black hover:text-black/80" href="/faqs" >
                                    Developers
                                </Link>

                            </div>

                        </div>

                        <div className="flex items-center gap-x-4 lg:gap-x-2 xl:gap-x-4 shrink-0">

                            <div className="hidden sm:block">

                                <LanguageDropdown />

                            </div>

                            <CountryDropdown />

                            <Link className="hidden lg:block" href='/auth/signin'>
                                <ButtonTwo className='bg-black'>
                                    Sign In
                                </ButtonTwo>
                            </Link>

                            <Link className="hidden lg:block" href='/auth/signup'>
                                <ButtonTwo className='bg-primary'>
                                    Get Started
                                </ButtonTwo>
                            </Link>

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

            <div ref={companyMenuRef}>
                <CompanyMegaMenu open={isCompanyMenuVisible} />
            </div>

            <div ref={megaMenuRef}>
                <ProductMegaMenu open={isMegaMenuVisible} />
            </div>

        </div>
    );
};

export default Header;
