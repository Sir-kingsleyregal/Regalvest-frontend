import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { ChevronDownIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const MobileNav = ({ open, setOpen }) => {
    const [drop, setDrop] = useState(false);

    return (
        <div className="block lg:hidden">
            {open && (
                <div
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 z-50 bg-slate-900/25 backdrop-blur-sm transition-opacity opacity-100"
                ></div>
            )}

            <aside
                className={`fixed inset-0 z-50 flex items-start justify-end overflow-y-auto transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div
                    className="min-h-full w-[min(18rem,calc(100vw-theme(spacing.10)))] bg-white shadow-2xl ring-1 ring-black/10 transform transition-transform duration-300 ease-in-out"
                    onClick={(e) => e.stopPropagation()}
                >
                    <button
                        type="button"
                        className="absolute right-6 top-5 flex h-8 w-8 items-center justify-center"
                        onClick={() => setOpen(false)}
                    >
                        <svg
                            className="h-3.5 w-3.5 overflow-visible stroke-slate-900"
                            fill="none"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path d="M0 0L14 14M14 0L0 14"></path>
                        </svg>
                    </button>

                    <nav className="divide-y divide-slate-900/10 text-base leading-7 text-slate-900">
                        <div className="px-8 py-6">
                            <Link href="/">
                                <Image
                                    src="/images/logo.svg"
                                    width={120}
                                    height={120}
                                    alt="Logo"
                                    className="h-full max-w-full transition-all duration-200 ease-soft-in-out max-h-8"
                                />
                            </Link>
                        </div>

                        <div className="px-8 py-6">
                            <div className="-my-2 items-start text-xs space-">
                                <div className="flex flex-col text-xs gap-y-2 font-medium">

                                    <div className="relative px-2">
                                        <Link href="javascript:void(0)"
                                            onClick={() => setDrop(!drop)}
                                            className="flex items-center justify-between gap-x-1 rounded-lg py-1 text-blue hover:text-blue/80 w-full"
                                        >
                                            <span>Products</span>
                                            <ChevronDownIcon
                                                className={`w-4 h-4 transition-transform duration-300 ${drop ? "rotate-180" : ""
                                                    }`}
                                            />
                                        </Link>

                                        <div className={`transition-all duration-300 ${drop ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                                                } overflow-hidden`}
                                        >
                                            <div className="bg-white text-xs mt-2 border-y py-2 px-2 flex flex-col">

                                                <Link className="inline-block rounded-lg px-2 py-0.5 text-blue hover:text-blue/80"  href="#features">
                                                    Save
                                                </Link>

                                                <Link className="inline-block rounded-lg px-2 py-0.5 text-blue hover:text-blue/80"  href="#features">
                                                    Invest
                                                </Link>

                                                <Link className="inline-block rounded-lg px-2 py-0.5 text-blue hover:text-blue/80"  href="#features">
                                                    Trade
                                                </Link>

                                                <Link className="inline-block rounded-lg px-2 py-0.5 text-blue hover:text-blue/80"  href="#features">
                                                    NFTs
                                                </Link>

                                            </div>
                                        </div>
                                    </div>

                                    <Link
                                        className="inline-block rounded-lg px-2 py-1 text-blue hover:text-blue/80"
                                        href="/about"
                                    >
                                        About us
                                    </Link>

                                    <Link
                                        className="inline-block rounded-lg px-2 py-1 text-blue hover:text-blue/80"
                                        href="/news"
                                    >
                                        News
                                    </Link>

                                    <Link
                                        className="inline-block rounded-lg px-2 py-1 text-blue hover:text-blue/80"
                                        href="/faqs"
                                    >
                                        FAQs
                                    </Link>

                                    <Link
                                        className="inline-block rounded-lg px-2 py-1 text-blue hover:text-blue/80"
                                        href="/contact"
                                    >
                                        Contact
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* BUTTON */}

                        <div className="px-8 py-6">
                            <div className="-my-2 flex flex-col gap-y-4">

                                <Link href="/auth/signin">
                                    <button
                                        type="button"
                                        className="p-0.5 cursor-pointer transition ease-in-out text-xs rounded-full ring-0 hover:ring-0 pl-3 hover:opacity-90 flex items-center justify-between border border-blue/30 w-full"
                                    >
                                        <span className="pr-2.5 text-xs">Sign in</span>
                                        <div className="rounded-full bg-success p-3">
                                            <ArrowRightIcon className="h-4 w-4 text-white" />
                                        </div>
                                    </button>
                                </Link>

                                <Link href="/auth/signup">
                                    <button
                                        type="button"
                                        className="p-0.5 cursor-pointer transition ease-in-out text-xs rounded-full ring-0 hover:ring-0 pl-3 hover:opacity-90 flex items-center btn-blue w-full justify-between"
                                    >
                                        <span className="pr-2.5 text-xs">Create an account</span>
                                        <div className="rounded-full bg-white p-3">
                                            <ArrowRightIcon className="h-4 w-4 text-blue" />
                                        </div>
                                    </button>
                                </Link>

                            </div>
                        </div>
                    </nav>
                </div>
            </aside>
        </div>
    );
};

export default MobileNav;
