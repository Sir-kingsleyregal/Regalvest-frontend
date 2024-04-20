import BreadChrumb from '@/components/dashboard/BreadChrumb'
import CompleteAccount from '@/components/dashboard/user/CompleteAccount'
import Expenses from '@/components/dashboard/user/Expenses'
import Overview from '@/components/dashboard/user/Overview'
import PortfolioPerformance from '@/components/dashboard/user/PortfolioPerformance'
import Essentials from '@/components/dashboard/user/Essentials'
import React from 'react'
import NewsLayout from '@/components/dashboard/news/NewsLayout'

const page = () => {
  return (
    <>

      <BreadChrumb title='Hey John -' desc='Here’s what’s happening on your  RegalVest dashboard' />

      {/* FIRST ROW */}

      <div className="flex flex-wrap mt-5 -mx-1.5">

        <div className="w-full flex-col px-1.5 mb-5 md:mb-0 md:w-[60%] md:flex-none flex gap-y-4">

          <Overview />

          <PortfolioPerformance />

        </div>

        <div className="w-full flex-col px-1.5 md:w-[40%] md:flex-none flex gap-y-4">

          <CompleteAccount />

          <Expenses />

        </div>

      </div>

      <Essentials />

      <NewsLayout />

    </>
  )
}

export default page 