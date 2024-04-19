'use client'

import { usePathname } from 'next/navigation'
import Image from 'next/image';
import Link from 'next/link';
import '/styles/sidebar.css'
import { useState } from 'react';

const SideBar = () => {

    const pathname = usePathname()

    const [ open, setOpen ] = useState(false)

    return (
        <>

        <button onClick={() => setOpen(true)} className="btn btn-primary">Open</button>
        
        <aside className={`sidebar fixed inset-y-0 left-0 flex-wrap items-center justify-between scrollbar-none overflow-x-hidden block p-0  pb-10 transition-all duration-200 -translate-x-full bg-[#202046] rounded-r-2xl border-0 z-10 shadow-none shadow-soft-xl ${open && 'translate-x-0'} max-w-64 xl:translate-x-0 w-[270px]`}>

            <div className="sticky top-0 bg-[#202046] w-full z-50 pb-4">
                <div className="xl:hidden">
                    <i className="absolute top-3 right-0 p-4 opacity-50 cursor-pointer fas fa-times text-blue"></i>
                </div>

                <Link href="/brand/dashboard" className="block px-8 py-8 m-auto text-center text-sm whitespace-nowrap text-secondary dark:text-white">
                    <Image
                        src='/images/logo_2.svg'
                        width={200}
                        height={200}
                        alt="Logo"
                        className="h-full max-w-full transition-all duration-200 ease-soft-in-out max-h-10 "
                    />
                </Link>

                <hr className="mb-3 mt-0 border-t border-[#A3AED080]" />
            </div>

            <div className="pt-4 overflow-y-auto">

                <div className="items-center block w-full h-auto grow basis-full px-4">

                    <ul className="flex flex-col pl-0 mb-0 list-none">

                        <li className="w-full mb-2.5">

                            <Link href="/dashboard" className={`${pathname === '/dashboard' ? 'active' : ''} text-sm my-0 flex items-center whitespace-nowrap rounded-lg px-2 text-white tracking-tight transition-all mb-1`}>

                                <div className="stroke-none text-lg flex items-center justify-center p-2.5 text-center ">
                                    <svg xmlns="http://www.w3.org/2000/svg" className='w-6 h-6' viewBox="0 0 22 22" fill="none">
                                        <path d="M16.3082 20.8542H5.69315C3.18148 20.8542 1.14648 18.81 1.14648 16.2984V9.50585C1.14648 8.25918 1.91648 6.69168 2.90648 5.92168L7.84732 2.07168C9.33232 0.916684 11.7065 0.861684 13.2465 1.94335L18.9115 5.91252C20.0023 6.67335 20.8548 8.30502 20.8548 9.63418V16.3075C20.8548 18.81 18.8198 20.8542 16.3082 20.8542ZM8.69065 3.15335L3.74982 7.00335C3.09898 7.51668 2.52148 8.68085 2.52148 9.50585V16.2984C2.52148 18.0492 3.94232 19.4792 5.69315 19.4792H16.3082C18.059 19.4792 19.4798 18.0584 19.4798 16.3075V9.63418C19.4798 8.75418 18.8473 7.53502 18.1231 7.04002L12.4582 3.07085C11.4132 2.33752 9.68982 2.37418 8.69065 3.15335Z" fill="#FFF" />
                                        <path d="M11 17.1875C10.6242 17.1875 10.3125 16.8758 10.3125 16.5V13.75C10.3125 13.3742 10.6242 13.0625 11 13.0625C11.3758 13.0625 11.6875 13.3742 11.6875 13.75V16.5C11.6875 16.8758 11.3758 17.1875 11 17.1875Z" fill="#FFF" />
                                    </svg>

                                </div>

                                <span className="ml-1 duration-300 opacity-100 pointer-events-none text-xs sm:text-sm ease-soft ">Dashboard</span>

                            </Link>
                        </li>

                        <li className="w-full mb-2.5">

                            <Link href="/dashboard/wallet" className={`${pathname === '/dashboard/wallet' ? 'active' : ''} text-sm my-0 flex items-center whitespace-nowrap rounded-lg px-2 text-white tracking-tight transition-all mb-1`}>

                                <div className="stroke-none text-lg flex items-center justify-center p-2.5 text-center ">
                                    <svg xmlns="http://www.w3.org/2000/svg" className='w-6 h-6' viewBox="0 0 22 22" fill="none">
                                        <path d="M16.3082 20.8542H5.69315C3.18148 20.8542 1.14648 18.81 1.14648 16.2984V9.50585C1.14648 8.25918 1.91648 6.69168 2.90648 5.92168L7.84732 2.07168C9.33232 0.916684 11.7065 0.861684 13.2465 1.94335L18.9115 5.91252C20.0023 6.67335 20.8548 8.30502 20.8548 9.63418V16.3075C20.8548 18.81 18.8198 20.8542 16.3082 20.8542ZM8.69065 3.15335L3.74982 7.00335C3.09898 7.51668 2.52148 8.68085 2.52148 9.50585V16.2984C2.52148 18.0492 3.94232 19.4792 5.69315 19.4792H16.3082C18.059 19.4792 19.4798 18.0584 19.4798 16.3075V9.63418C19.4798 8.75418 18.8473 7.53502 18.1231 7.04002L12.4582 3.07085C11.4132 2.33752 9.68982 2.37418 8.69065 3.15335Z" fill="#FFF" />
                                        <path d="M11 17.1875C10.6242 17.1875 10.3125 16.8758 10.3125 16.5V13.75C10.3125 13.3742 10.6242 13.0625 11 13.0625C11.3758 13.0625 11.6875 13.3742 11.6875 13.75V16.5C11.6875 16.8758 11.3758 17.1875 11 17.1875Z" fill="#FFF" />
                                    </svg>

                                </div>

                                <span className="ml-1 duration-300 opacity-100 pointer-events-none text-xs sm:text-sm ease-soft ">Wallet</span>

                            </Link>
                        </li>

                        <li className="w-full mb-2.5">

                            <Link href="/dashboard/trade" className={`${pathname === '/dashboard/trade' ? 'active' : ''} text-sm my-0 flex items-center whitespace-nowrap rounded-lg px-2 text-white tracking-tight transition-all mb-1`}>

                                <div className="stroke-none text-lg flex items-center justify-center p-2.5 text-center ">
                                    <svg xmlns="http://www.w3.org/2000/svg" className='w-6 h-6' viewBox="0 0 22 22" fill="none">
                                        <path d="M16.3082 20.8542H5.69315C3.18148 20.8542 1.14648 18.81 1.14648 16.2984V9.50585C1.14648 8.25918 1.91648 6.69168 2.90648 5.92168L7.84732 2.07168C9.33232 0.916684 11.7065 0.861684 13.2465 1.94335L18.9115 5.91252C20.0023 6.67335 20.8548 8.30502 20.8548 9.63418V16.3075C20.8548 18.81 18.8198 20.8542 16.3082 20.8542ZM8.69065 3.15335L3.74982 7.00335C3.09898 7.51668 2.52148 8.68085 2.52148 9.50585V16.2984C2.52148 18.0492 3.94232 19.4792 5.69315 19.4792H16.3082C18.059 19.4792 19.4798 18.0584 19.4798 16.3075V9.63418C19.4798 8.75418 18.8473 7.53502 18.1231 7.04002L12.4582 3.07085C11.4132 2.33752 9.68982 2.37418 8.69065 3.15335Z" fill="#FFF" />
                                        <path d="M11 17.1875C10.6242 17.1875 10.3125 16.8758 10.3125 16.5V13.75C10.3125 13.3742 10.6242 13.0625 11 13.0625C11.3758 13.0625 11.6875 13.3742 11.6875 13.75V16.5C11.6875 16.8758 11.3758 17.1875 11 17.1875Z" fill="#FFF" />
                                    </svg>

                                </div>

                                <span className="ml-1 duration-300 opacity-100 pointer-events-none text-xs sm:text-sm ease-soft ">Trade</span>

                            </Link>
                        </li>

                        <li className="w-full mb-2.5">

                            <Link href="/dashboard/pay" className={`${pathname === '/dashboard/pay' ? 'active' : ''} text-sm my-0 flex items-center whitespace-nowrap rounded-lg px-2 text-white tracking-tight transition-all mb-1`}>

                                <div className="stroke-none text-lg flex items-center justify-center p-2.5 text-center ">
                                    <svg xmlns="http://www.w3.org/2000/svg" className='w-6 h-6' viewBox="0 0 22 22" fill="none">
                                        <path d="M16.3082 20.8542H5.69315C3.18148 20.8542 1.14648 18.81 1.14648 16.2984V9.50585C1.14648 8.25918 1.91648 6.69168 2.90648 5.92168L7.84732 2.07168C9.33232 0.916684 11.7065 0.861684 13.2465 1.94335L18.9115 5.91252C20.0023 6.67335 20.8548 8.30502 20.8548 9.63418V16.3075C20.8548 18.81 18.8198 20.8542 16.3082 20.8542ZM8.69065 3.15335L3.74982 7.00335C3.09898 7.51668 2.52148 8.68085 2.52148 9.50585V16.2984C2.52148 18.0492 3.94232 19.4792 5.69315 19.4792H16.3082C18.059 19.4792 19.4798 18.0584 19.4798 16.3075V9.63418C19.4798 8.75418 18.8473 7.53502 18.1231 7.04002L12.4582 3.07085C11.4132 2.33752 9.68982 2.37418 8.69065 3.15335Z" fill="#FFF" />
                                        <path d="M11 17.1875C10.6242 17.1875 10.3125 16.8758 10.3125 16.5V13.75C10.3125 13.3742 10.6242 13.0625 11 13.0625C11.3758 13.0625 11.6875 13.3742 11.6875 13.75V16.5C11.6875 16.8758 11.3758 17.1875 11 17.1875Z" fill="#FFF" />
                                    </svg>

                                </div>

                                <span className="ml-1 duration-300 opacity-100 pointer-events-none text-xs sm:text-sm ease-soft ">Pay</span>

                            </Link>
                        </li>

                        <li className="w-full mb-2.5">

                            <Link href="/dashboard/pay" className={`${pathname === '/dashboard/pay' ? 'active' : ''} text-sm my-0 flex items-center whitespace-nowrap rounded-lg px-2 text-white tracking-tight transition-all mb-1`}>

                                <div className="stroke-none text-lg flex items-center justify-center p-2.5 text-center ">
                                    <svg xmlns="http://www.w3.org/2000/svg" className='w-6 h-6' viewBox="0 0 22 22" fill="none">
                                        <path d="M16.3082 20.8542H5.69315C3.18148 20.8542 1.14648 18.81 1.14648 16.2984V9.50585C1.14648 8.25918 1.91648 6.69168 2.90648 5.92168L7.84732 2.07168C9.33232 0.916684 11.7065 0.861684 13.2465 1.94335L18.9115 5.91252C20.0023 6.67335 20.8548 8.30502 20.8548 9.63418V16.3075C20.8548 18.81 18.8198 20.8542 16.3082 20.8542ZM8.69065 3.15335L3.74982 7.00335C3.09898 7.51668 2.52148 8.68085 2.52148 9.50585V16.2984C2.52148 18.0492 3.94232 19.4792 5.69315 19.4792H16.3082C18.059 19.4792 19.4798 18.0584 19.4798 16.3075V9.63418C19.4798 8.75418 18.8473 7.53502 18.1231 7.04002L12.4582 3.07085C11.4132 2.33752 9.68982 2.37418 8.69065 3.15335Z" fill="#FFF" />
                                        <path d="M11 17.1875C10.6242 17.1875 10.3125 16.8758 10.3125 16.5V13.75C10.3125 13.3742 10.6242 13.0625 11 13.0625C11.3758 13.0625 11.6875 13.3742 11.6875 13.75V16.5C11.6875 16.8758 11.3758 17.1875 11 17.1875Z" fill="#FFF" />
                                    </svg>

                                </div>

                                <span className="ml-1 duration-300 opacity-100 pointer-events-none text-xs sm:text-sm ease-soft ">Pay</span>

                            </Link>
                        </li>

                        <li className="w-full mb-2.5">

                            <Link href="/dashboard/pay" className={`${pathname === '/dashboard/pay' ? 'active' : ''} text-sm my-0 flex items-center whitespace-nowrap rounded-lg px-2 text-white tracking-tight transition-all mb-1`}>

                                <div className="stroke-none text-lg flex items-center justify-center p-2.5 text-center ">
                                    <svg xmlns="http://www.w3.org/2000/svg" className='w-6 h-6' viewBox="0 0 22 22" fill="none">
                                        <path d="M16.3082 20.8542H5.69315C3.18148 20.8542 1.14648 18.81 1.14648 16.2984V9.50585C1.14648 8.25918 1.91648 6.69168 2.90648 5.92168L7.84732 2.07168C9.33232 0.916684 11.7065 0.861684 13.2465 1.94335L18.9115 5.91252C20.0023 6.67335 20.8548 8.30502 20.8548 9.63418V16.3075C20.8548 18.81 18.8198 20.8542 16.3082 20.8542ZM8.69065 3.15335L3.74982 7.00335C3.09898 7.51668 2.52148 8.68085 2.52148 9.50585V16.2984C2.52148 18.0492 3.94232 19.4792 5.69315 19.4792H16.3082C18.059 19.4792 19.4798 18.0584 19.4798 16.3075V9.63418C19.4798 8.75418 18.8473 7.53502 18.1231 7.04002L12.4582 3.07085C11.4132 2.33752 9.68982 2.37418 8.69065 3.15335Z" fill="#FFF" />
                                        <path d="M11 17.1875C10.6242 17.1875 10.3125 16.8758 10.3125 16.5V13.75C10.3125 13.3742 10.6242 13.0625 11 13.0625C11.3758 13.0625 11.6875 13.3742 11.6875 13.75V16.5C11.6875 16.8758 11.3758 17.1875 11 17.1875Z" fill="#FFF" />
                                    </svg>

                                </div>

                                <span className="ml-1 duration-300 opacity-100 pointer-events-none text-xs sm:text-sm ease-soft ">Pay</span>

                            </Link>
                        </li>

                        <li className="w-full mb-2.5">

                            <Link href="/dashboard/pay" className={`${pathname === '/dashboard/pay' ? 'active' : ''} text-sm my-0 flex items-center whitespace-nowrap rounded-lg px-2 text-white tracking-tight transition-all mb-1`}>

                                <div className="stroke-none text-lg flex items-center justify-center p-2.5 text-center ">
                                    <svg xmlns="http://www.w3.org/2000/svg" className='w-6 h-6' viewBox="0 0 22 22" fill="none">
                                        <path d="M16.3082 20.8542H5.69315C3.18148 20.8542 1.14648 18.81 1.14648 16.2984V9.50585C1.14648 8.25918 1.91648 6.69168 2.90648 5.92168L7.84732 2.07168C9.33232 0.916684 11.7065 0.861684 13.2465 1.94335L18.9115 5.91252C20.0023 6.67335 20.8548 8.30502 20.8548 9.63418V16.3075C20.8548 18.81 18.8198 20.8542 16.3082 20.8542ZM8.69065 3.15335L3.74982 7.00335C3.09898 7.51668 2.52148 8.68085 2.52148 9.50585V16.2984C2.52148 18.0492 3.94232 19.4792 5.69315 19.4792H16.3082C18.059 19.4792 19.4798 18.0584 19.4798 16.3075V9.63418C19.4798 8.75418 18.8473 7.53502 18.1231 7.04002L12.4582 3.07085C11.4132 2.33752 9.68982 2.37418 8.69065 3.15335Z" fill="#FFF" />
                                        <path d="M11 17.1875C10.6242 17.1875 10.3125 16.8758 10.3125 16.5V13.75C10.3125 13.3742 10.6242 13.0625 11 13.0625C11.3758 13.0625 11.6875 13.3742 11.6875 13.75V16.5C11.6875 16.8758 11.3758 17.1875 11 17.1875Z" fill="#FFF" />
                                    </svg>

                                </div>

                                <span className="ml-1 duration-300 opacity-100 pointer-events-none text-xs sm:text-sm ease-soft ">Pay</span>

                            </Link>
                        </li>

                        <li className="w-full mb-2.5">

                            <Link href="/dashboard/pay" className={`${pathname === '/dashboard/pay' ? 'active' : ''} text-sm my-0 flex items-center whitespace-nowrap rounded-lg px-2 text-white tracking-tight transition-all mb-1`}>

                                <div className="stroke-none text-lg flex items-center justify-center p-2.5 text-center ">
                                    <svg xmlns="http://www.w3.org/2000/svg" className='w-6 h-6' viewBox="0 0 22 22" fill="none">
                                        <path d="M16.3082 20.8542H5.69315C3.18148 20.8542 1.14648 18.81 1.14648 16.2984V9.50585C1.14648 8.25918 1.91648 6.69168 2.90648 5.92168L7.84732 2.07168C9.33232 0.916684 11.7065 0.861684 13.2465 1.94335L18.9115 5.91252C20.0023 6.67335 20.8548 8.30502 20.8548 9.63418V16.3075C20.8548 18.81 18.8198 20.8542 16.3082 20.8542ZM8.69065 3.15335L3.74982 7.00335C3.09898 7.51668 2.52148 8.68085 2.52148 9.50585V16.2984C2.52148 18.0492 3.94232 19.4792 5.69315 19.4792H16.3082C18.059 19.4792 19.4798 18.0584 19.4798 16.3075V9.63418C19.4798 8.75418 18.8473 7.53502 18.1231 7.04002L12.4582 3.07085C11.4132 2.33752 9.68982 2.37418 8.69065 3.15335Z" fill="#FFF" />
                                        <path d="M11 17.1875C10.6242 17.1875 10.3125 16.8758 10.3125 16.5V13.75C10.3125 13.3742 10.6242 13.0625 11 13.0625C11.3758 13.0625 11.6875 13.3742 11.6875 13.75V16.5C11.6875 16.8758 11.3758 17.1875 11 17.1875Z" fill="#FFF" />
                                    </svg>

                                </div>

                                <span className="ml-1 duration-300 opacity-100 pointer-events-none text-xs sm:text-sm ease-soft ">Pay</span>

                            </Link>
                        </li>

                        <li className="w-full mb-2.5">

                            <Link href="/dashboard/pay" className={`${pathname === '/dashboard/pay' ? 'active' : ''} text-sm my-0 flex items-center whitespace-nowrap rounded-lg px-2 text-white tracking-tight transition-all mb-1`}>

                                <div className="stroke-none text-lg flex items-center justify-center p-2.5 text-center ">
                                    <svg xmlns="http://www.w3.org/2000/svg" className='w-6 h-6' viewBox="0 0 22 22" fill="none">
                                        <path d="M16.3082 20.8542H5.69315C3.18148 20.8542 1.14648 18.81 1.14648 16.2984V9.50585C1.14648 8.25918 1.91648 6.69168 2.90648 5.92168L7.84732 2.07168C9.33232 0.916684 11.7065 0.861684 13.2465 1.94335L18.9115 5.91252C20.0023 6.67335 20.8548 8.30502 20.8548 9.63418V16.3075C20.8548 18.81 18.8198 20.8542 16.3082 20.8542ZM8.69065 3.15335L3.74982 7.00335C3.09898 7.51668 2.52148 8.68085 2.52148 9.50585V16.2984C2.52148 18.0492 3.94232 19.4792 5.69315 19.4792H16.3082C18.059 19.4792 19.4798 18.0584 19.4798 16.3075V9.63418C19.4798 8.75418 18.8473 7.53502 18.1231 7.04002L12.4582 3.07085C11.4132 2.33752 9.68982 2.37418 8.69065 3.15335Z" fill="#FFF" />
                                        <path d="M11 17.1875C10.6242 17.1875 10.3125 16.8758 10.3125 16.5V13.75C10.3125 13.3742 10.6242 13.0625 11 13.0625C11.3758 13.0625 11.6875 13.3742 11.6875 13.75V16.5C11.6875 16.8758 11.3758 17.1875 11 17.1875Z" fill="#FFF" />
                                    </svg>

                                </div>

                                <span className="ml-1 duration-300 opacity-100 pointer-events-none text-xs sm:text-sm ease-soft ">Pay</span>

                            </Link>
                        </li>

                    </ul>

                </div>

                <div className="relative pr-4 mt-5">

                </div>

            </div>

        </aside>

        </>
    )
}

export default SideBar