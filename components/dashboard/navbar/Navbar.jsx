'use client'
import BellIcon from '@/components/icons/BellIcon';
import InboxIcon from '@/components/icons/InboxIcon';
import { usePathname } from 'next/navigation'
import LanguageDropdown from '../LanguageDropdown';
import ProfileDropdown from '../ProfileDropdown';
import { useSession } from 'next-auth/react';

const NavBar = ({ open, setOpen, role }) => {

    const pathname = usePathname()
    const trimmedPathname = pathname.substring(1);
    const pageName = trimmedPathname.startsWith('dashboard/') ? trimmedPathname.substring(10) : trimmedPathname;

    const { data: session } = useSession();

    return (
        <header className="flex flex-wrap sm:justify-start sm:flex-nowrap z-50 w-full bg-[#FAFAFB] border-b  text-sm py-3 ">
            <nav className="flex basis-full items-center w-full mx-auto px-3 md:px-6">

                <div className="w-full flex items-center ml-auto justify-between sm:gap-x-3 sm:order-3">

                    <div className="mr-5 md:mr-8">
                        <span className="flex-none text-xs sm:text-sm md:text-base font-bold text-black capitalize">
                            {pageName.split('/')[0]}
                        </span>
                    </div>

                    {/* MENU BAR ICON */}
                    <div onClick={() => setOpen(!open)} className="xl:hidden">
                        <button type="button" className="inline-flex flex-shrink-0 justify-center items-center pr-4 gap-2  rounded-full font-medium hover:bg-white/[.2] text-black align-middle  transition-all text-xs">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                                <path fillRule="evenodd" d="M3 9a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 9zm0 6.75a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75z" clipRule="evenodd" />
                            </svg>

                        </button>
                    </div>

                    {/* SEACH INPUT */}
                    <div className="hidden mx-auto md:block relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pointer-events-none z-20 pl-4">
                            <svg className="h-4 w-4 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
                                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" />
                            </svg>
                        </div>
                        <input type="search" className="py-2 px-4 pl-11 block w-80 bg-white rounded-xl text-xs border-gray-200" placeholder="Type to search" />
                    </div>

                    <div className="flex flex-row items-center justify-end gap-x-4">

                        { role == 'user' && (

                            <>

                                <LanguageDropdown />

                                {/* INBOX */}
                                <div className="relative cursor-pointer mt-1 pt-1">
                                    <div className="absolute w-[18px] h-[18px] -top-1 -right-2 rounded-full text-white flex items-center justify-center text-[11px] bg-primary">0</div>
                                    <InboxIcon color='#000' width="20" height="21" />
                                </div>

                                {/* NOTIFICATION */}
                                <div className="relative cursor-pointer lg:me-3">
                                    <div className="absolute w-[18px] h-[18px] -top-1 -right-2 rounded-full text-white flex items-center justify-center text-[11px] bg-primary">0</div>
                                    <BellIcon color='#000' width="20" height="21" />
                                </div>

                            </>

                        )}

                        <ProfileDropdown role={role} user={session?.user} />

                    </div>

                </div>

            </nav>
        </header>
    )
}

export default NavBar