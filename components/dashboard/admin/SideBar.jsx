'use client'

import { usePathname } from 'next/navigation'
import Image from 'next/image';
import Link from 'next/link';
import DashboardIcon from '@/components/icons/DashboardIcon';
import WalletIcon from '@/components/icons/WalletIcon';
import TradeIcon from '@/components/icons/TradeIcon';
// import PayIcon from '@/components/icons/PayIcon';
import SavingsIcon from '@/components/icons/SavingsIcon';
import InvestIcon from '@/components/icons/InvestIcon';
import AcademyIcon from '@/components/icons/AcademyIcon';
import SettingsIcon from '@/components/icons/SettingsIcon';
// import ExchangeIcon from '@/components/icons/ExchangeIcon';
import { XMarkIcon } from "@heroicons/react/24/solid"
import { signOut } from 'next-auth/react';
import SidebarLink from '../sidebar/SidebarLink';
import { ChatBubbleBottomCenterTextIcon, EnvelopeOpenIcon, UserGroupIcon, UsersIcon } from '@heroicons/react/24/outline';

const SideBar = ({ open, setOpen }) => {

    const pathname = usePathname()

    const links = [
        { href: '/kirakira/dashboard/user', icon: <UsersIcon className='size-6 text-white' />, text: 'Users' },
        { href: '/kirakira/dashboard/wallet', icon: <WalletIcon color='#FFF' />, text: 'Wallet' },
        { href: '/kirakira/dashboard/transactions', icon: <TradeIcon color='#FFF' />, text: 'Transactions' },
        { href: '/kirakira/dashboard/savings', icon: <SavingsIcon color='#FFF' />, text: 'Savings' },
        { href: '/kirakira/dashboard/investment', icon: <InvestIcon color='#FFF' />, text: 'Investments' },
        // { href: '/kirakira/dashboard/exchange', icon: <ExchangeIcon color='#FFF' />, text: 'Exchange' },
        { href: '/kirakira/dashboard/faq', icon: <AcademyIcon color='#FFF' />, text: 'FAQ' },
        { href: '/kirakira/dashboard/testimonial', icon: <UserGroupIcon className='w-6 h-6' color='#FFF' />, text: 'Testimonial' },
        { href: '/kirakira/dashboard/contact', icon: <ChatBubbleBottomCenterTextIcon className='w-6 h-6' color='#FFF' />, text: 'Contact' },
        { href: '/kirakira/dashboard/subscriber', icon: <EnvelopeOpenIcon className='w-6 h-6' color='#FFF' />, text: 'Subscriber' },
        { href: '/kirakira/dashboard/settings', icon: <SettingsIcon color='#FFF' />, text: 'Settings' },
    ];

    const handleLinkClick = () => {
        setTimeout(() => {
            setOpen(false);
        }, 100);
    };

    return (
        <>

            {open && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 block lg:hidden z-20"
                    onClick={() => setOpen(false)}
                />
            )}

            <aside className={`sidebar fixed inset-y-0 left-0 flex-wrap items-center justify-between scrollbar-none overflow-x-hidden block p-0  pb-10 transition-all duration-200 -translate-x-full bg-blue rounded-r-2xl border-0 z-10 ${open && 'translate-x-0'} max-w-64 xl:translate-x-0 w-[270px] z-50`}>

                <div className="sticky top-0 bg-blue w-full z-50 pb-4">

                    <div className="xl:hidden" onClick={() => setOpen(false)}>
                        <i className="absolute top-3 right-0 p-4 opacity-50 cursor-pointer text-white"> <XMarkIcon className='h-6 w-6 ' /> </i>
                    </div>

                    <Link href="/kirakira/dashboard" className="block px-8 py-8 m-auto -ml-4 text-center whitespace-nowrap" onClick={handleLinkClick}>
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
                                <SidebarLink
                                    href='/kirakira/dashboard'
                                    icon={<DashboardIcon color='#FFF' />}
                                    text='Dashboard'
                                    isActive={pathname === '/kirakira/dashboard'}
                                    onClick={handleLinkClick}
                                />
                            </li>

                            {links.map((link, index) => (
                                <li key={index} className="w-full mb-2.5">
                                    <SidebarLink
                                        href={link.href}
                                        icon={link.icon}
                                        text={link.text}
                                        isActive={pathname.startsWith(link.href)}
                                        onClick={handleLinkClick}
                                    />
                                </li>
                            ))}

                        </ul>
                    </div>

                    <div className="relative mt-8 px-4">

                        {/* <hr className="mb-4 mt-0 border-t border-[#A3AED080]" />

                        <SidebarLink
                            href='/kirakira/dashboard/support'
                            icon={<ExchangeIcon color='#FFF' />}
                            text='Support'
                            isActive={pathname === '/kirakira/dashboard/support'}
                            onClick={handleLinkClick}
                        /> */}

                        <button onClick={async () => await signOut({ callbackUrl: '/kirakira/login' })} className="btn bg-[#9D91EC70] text-white font-medium flex items-center gap-x-3 mt-5 w-full py-2 justify-center">
                            <svg width="19" height="18" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12.168 5.83366L8.0013 10.0003L12.168 14.167" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M8 10L18 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M8 17.5H4.66667C4.22464 17.5 3.80072 17.3244 3.48816 17.0118C3.1756 16.6993 3 16.2754 3 15.8333L3 4.16667C3 3.72464 3.1756 3.30072 3.48816 2.98816C3.80072 2.6756 4.22464 2.5 4.66667 2.5H8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>

                            <span>Log out</span>
                        </button>

                    </div>

                </div>

            </aside>

        </>
    )
}

export default SideBar