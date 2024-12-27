import Expenses from '@/components/dashboard/user/Expenses'
import Overview from '@/components/dashboard/user/Overview'
import PortfolioPerformance from '@/components/dashboard/user/PortfolioPerformance'
import React from 'react'

const AdminDashboardView = () => {
    return (
        <>

            <div className="flex flex-wrap -mx-1.5">

                <div className="w-full flex-col px-1.5 mb-5 md:mb-0 md:w-[60%] md:flex-none flex gap-y-4">

                    <Overview admin={true} />

                    <PortfolioPerformance />

                </div>

                <div className="w-full flex-col px-1.5 md:w-[40%] md:flex-none flex gap-y-4">

                    <Expenses/>

                </div>

            </div>

        </>
    )
}

export default AdminDashboardView