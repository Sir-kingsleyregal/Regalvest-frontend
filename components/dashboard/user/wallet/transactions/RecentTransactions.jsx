import DashboardFilter from '@/components/dashboard/DashboardFilter'
import React, { useState } from 'react'
import RecentTransactionTable from './RecentTransactionTable';
import Pagination from '@/components/dashboard/Pagination';

const RecentTransactions = () => {

    const statuses = ['view all', 'successful', 'failed', 'pending'];

    const [selectedFilters, setSelectedFilters] = useState({ status: statuses[0] });

    const active = statuses[0]
    const activeTab = selectedFilters.status

    const handleFilterChange = (filter) => {
        setSelectedFilters((prevFilters) => ({ ...prevFilters, ...filter }));
    };

    return (
        <div className="flex-1 w-full flex flex-col min-w-0 break-words py-5 bg-white shadow-soft-xl rounded-lg bg-clip-border mt-4">

            <div className="px-5 border-b pb-3">
                <div className="flex items-center flex-wrap gap-x-3 gap-y.1">
                    <p className="text-base text-black font-medium">Recent Transactions</p>
                    <div className="rounded-full py-0.5 px-3 bg-[#ECEAFB] text-[#5341CD] text-xs 2xl:text-sm tracking-tight">
                        <span>3,493  transactions initiated</span>
                    </div>
                </div>
                <p className="text-dark/70 text-xs pt-1 sm:pt-0">Keep track of user transaction report</p>
            </div>

            <div className="pt-5 pb-1 text-xs">

                <div className="px-5 mb-5">
                    <DashboardFilter active={active} statuses={statuses} onFilterChange={handleFilterChange} />
                </div>

                <div className="px-1">
                    <RecentTransactionTable selectedStatus={activeTab} />
                </div>

                <Pagination />

            </div>

        </div>
    )
}

export default RecentTransactions