import Image from "next/image";
import Link from "next/link";
import React from "react";

const MobileNav = ({ open, setOpen }) => {
    return (
        <>

            {open && (
                <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">

                    <div className="absolute inset-0 bg-slate-900/25 backdrop-blur-sm transition-opacity opacity-100"></div>

                    <div className={`fixed inset-0 flex items-start justify-end overflow-y-auto transition-transform duration-300 translate-x-0`}>

                        <div className="min-h-full w-[min(20rem,calc(100vw-theme(spacing.10)))] bg-white shadow-2xl ring-1 ring-black/10 transform transition-transform duration-300 ease-in-out">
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
                                    <div className="-my-2 items-start space-y-2">
                                        <a className="block w-full py-2 font-semibold" href="/components">
                                            Components
                                        </a>
                                        <a className="block w-full py-2 font-semibold" href="/templates">
                                            Templates
                                        </a>
                                        <a className="block w-full py-2 font-semibold" href="/documentation">
                                            Documentation
                                        </a>
                                    </div>
                                </div>
                                <div className="px-8 py-6">
                                    <div className="-my-2 space-y-4">
                                        <a className="block w-full py-2 font-semibold" href="/login">
                                            Sign in
                                        </a>
                                        <a
                                            className="inline-flex justify-center rounded-lg text-sm font-semibold py-3 px-4 bg-slate-900 text-white hover:bg-slate-700 w-full"
                                            href="/all-access"
                                        >
                                            <span>
                                                Get all-access <span aria-hidden="true">→</span>
                                            </span>
                                        </a>
                                    </div>
                                </div>
                            </nav>
                        </div>

                    </div>

                </div>
            )}

        </>
    );
};

export default MobileNav;
