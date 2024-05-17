import Image from "next/image";
import Link from "next/link";
import React from "react";
import ButtonOne from "../ui/buttons/ButtonOne";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

const Header = () => {
    return (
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

                            <Link className="inline-block rounded-lg px-2 py-1 text-blue hover:text-blue/80" href="#features" >
                                Products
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

                        <div className="hidden lg:block">
                            <button
                                type="button"
                                className="p-0.5 cursor-pointer transition ease-in-out text-xs rounded-full ring-0 hover:ring-0 pl-3 hover:opacity-90 flex items-center border border-blue/30"
                            >
                                <span className="pr-2.5 text-xs">Sign in</span>
                                <div className='rounded-full bg-success p-2'>
                                    <ArrowRightIcon className='h-4 w-4 text-white' />
                                </div>
                            </button>
                        </div>

                        <button
                                type="button"
                                className="p-0.5 cursor-pointer transition ease-in-out text-xs rounded-full ring-0 hover:ring-0 pl-3 hover:opacity-90 flex items-center btn-blue"
                            >
                                <span className="pr-2.5 text-xs">Create an account</span>
                                <div className='rounded-full bg-white p-2'>
                                    <ArrowRightIcon className='h-4 w-4 text-blue' />
                                </div>
                            </button>

                        <div className="-mr-1 lg:hidden">
                            <div data-headlessui-state="">
                                <button
                                    className="relative z-10 flex h-8 w-8 items-center justify-center ui-not-focus-visible:outline-none"
                                    aria-label="Toggle Navigation"
                                    type="button"
                                    aria-expanded="false"
                                    data-headlessui-state=""
                                    id="headlessui-popover-button-:Rnpnla:"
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
                            <div hidden=""></div>
                        </div>

                    </div>

                </nav>
            </div>
        </header>
    );
};

export default Header;
