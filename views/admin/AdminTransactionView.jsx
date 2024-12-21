'use client'

import DashboardFilter from '@/components/dashboard/DashboardFilter'
import React, { useEffect, useState } from 'react';
import Pagination from '@/components/dashboard/Pagination';
import Empty from '@/components/dashboard/Empty';
import RecentTransactionTable from '@/components/dashboard/user/wallet/transactions/RecentTransactionTable';
import adminService from '@/services/adminService';
import { removeEmptyFields } from '@/utils/EmptyFields';

const AdminTransactionView = ({ session }) => {

    const { accessToken } = session?.user

    const statuses = ['all', 'successful', 'failed', 'pending'];

    const [selectedFilters, setSelectedFilters] = useState({ status: statuses[0] });
    const active = statuses[0]
    const activeTab = selectedFilters.status
    // const handleFilterChange = (filter) => {
    //     setSelectedFilters((prevFilters) => ({ ...prevFilters, ...filter }));
    // };

    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(false)
    const [totalPages, setTotalPages] = useState(0)

    // PAGINATION
    const [params, setParams] = useState({
        page: 1,
        perPage: 50,
        email: '',
        startDate: '', 
        endDate: ''
    });

    const handleFilterChange = (filter) => {
        setParams((prevParams) => ({
            ...prevParams,
            email: filter.searchQuery,
            page: 1,
            startDate: filter.startDate, 
            endDate: filter.endDate
        }));
    };

    const cleanedSearchCriteria = removeEmptyFields(params);

    const handlePageChange = (newPage) => {
        setParams((prevSearchCriteria) => ({
            ...prevSearchCriteria,
            page: newPage,
        }));
    };

    const getTransaction = async () => {
        setLoading(true)
        try {
            const response = await adminService.getTransactionHistory(accessToken, cleanedSearchCriteria)
            setTransactions(response.data?.rows || []);
            setTotalPages(response.data.count)
        } catch (error) {

        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getTransaction();
    }, [params]);

    return (
        <div className="flex-1 w-full flex flex-col min-w-0 break-words py-5 bg-white shadow-soft-xl rounded-lg bg-clip-border mt-4">

            <div className="px-5 border-b pb-3">
                <div className="flex items-center flex-wrap gap-x-3 gap-y.1">
                    <p className="text-base text-black font-medium">Recent Transactions</p>
                    {/* <div className="rounded-full py-0.5 px-3 bg-[#ECEAFB] text-[#5341CD] text-xs 2xl:text-sm tracking-tight">
                        <span>3,493  transactions initiated</span>
                    </div> */}
                </div>
                <p className="text-dark/70 text-xs pt-1 sm:pt-0">Keep track of user transaction report</p>
            </div>

            <div className="pt-5 pb-1 text-xs">

                <div className="px-5 border-b pb-5">
                    <DashboardFilter showStatusFilter={true} placeholder='Search By Email' active={active} statuses={statuses} onFilterChange={handleFilterChange} />
                </div>

                <div className="min-h-40 px-1 flex justify-center flex-col">

                    {loading ? (

                        <div className="flex justify-center items-center h-full">
                            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500">
                            </div>
                        </div>

                    ) :

                        !transactions.length ? (

                            <Empty content='Your transactions will appear here' />

                        ) : (

                            <>

                                <RecentTransactionTable admin={true} transactions={transactions} selectedStatus={activeTab} />

                                <Pagination
                                    currentPage={params?.page}
                                    totalItems={totalPages}
                                    perPage={params?.perPage}
                                    onPageChange={handlePageChange}
                                />

                            </>

                        )}

                </div>

            </div>

        </div>
    )
}

export default AdminTransactionView