import CompleteAccount from '@/components/dashboard/user/CompleteAccount'
import Expenses from '@/components/dashboard/user/Expenses'
import Overview from '@/components/dashboard/user/Overview'
import PortfolioPerformance from '@/components/dashboard/user/PortfolioPerformance'
import Essentials from '@/components/dashboard/user/Essentials'
import React from 'react'
import NewsLayout from '@/components/dashboard/news/NewsLayout'
import PlayStore from '@/public/images/dashboard/play_store.svg'
import AppStore from '@/public/images/dashboard/app_store.svg'
import Image from 'next/image'
import Link from 'next/link'

const DashboardView = ({ session }) => {

    const { accessToken, ...user } = session?.user

    return (
        <>

            <div className="flex flex-col md:flex-row md:items-center justify-between flex-wrap gap-y-3 bg-blue rounded-xl py-5 md:py-2 px-5 mb-5">

                <p className="text-xs tracking-tight text-white"> <span className="font-semibold">Hey <span className="capitalize">{user.name}</span> -</span>
                    {!user?.kyc ? (
                        <span className='pl-1'>we need to verify your identity. Please complete the
                            <Link href='/dashboard/settings' className="text-success underline underline-offset-2 pl-1"> KYC Verification</Link>
                        </span>
                    ) : (
                        <span className='pl-1'>Here’s what’s happening on your  RegalVest dashboard</span>
                    )}
                </p>

                <div className="flex items-center gap-x-2 justify-end">

                    <a href="http://" target="_blank" rel="noopener noreferrer">
                        <Image src={PlayStore} width={90} height={34} className='object-fill w-24' />
                    </a>

                    <a href="http://" target="_blank" rel="noopener noreferrer">
                        <Image src={AppStore} width={90} height={34} className='object-fill w-24' />
                    </a>

                </div>

            </div>

            {/* FIRST ROW */}

            <div className="flex flex-wrap -mx-1.5">

                <div className="w-full flex-col px-1.5 mb-5 md:mb-0 md:w-[60%] md:flex-none flex gap-y-4">

                    <Overview />

                    <PortfolioPerformance />

                </div>

                <div className="w-full flex-col px-1.5 md:w-[40%] md:flex-none flex gap-y-4">

                    {!user?.kyc && (
                        <CompleteAccount />
                    )}

                    <Expenses />

                </div>

            </div>

            <Essentials />

            <NewsLayout />

        </>
    )
}

export default DashboardView 