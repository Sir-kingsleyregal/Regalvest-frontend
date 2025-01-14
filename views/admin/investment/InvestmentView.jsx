'use client'

import Pagination from '@/components/dashboard/Pagination';
import Empty from '@/components/dashboard/Empty';
import { useEffect, useState } from 'react';
import adminService from '@/services/adminService';
import BreadCrumb from '@/components/dashboard/admin/BreadCrumb';
import Button from '@/components/ui/buttons/Button';
import Link from 'next/link';
import InvestmentTable from '@/components/dashboard/admin/table/InvestmentTable';
import DashboardFilter from '@/components/dashboard/DashboardFilter';
import { removeEmptyFields } from '@/utils/EmptyFields';

const InvestmentView = () => {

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

    const handlePageChange = (newPage) => {
        setParams((prevSearchCriteria) => ({
            ...prevSearchCriteria,
            page: newPage,
        }));
    };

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

    const getTransaction = async () => {
        setLoading(true)
        try {
            const response = await adminService.getInvestmentHistory(cleanedSearchCriteria)
            setTransactions(response.rows || []);
            setTotalPages(response.count)
        } catch (error) {

        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        getTransaction();
    }, [params]);

    return (
        <>

            <div className="flex items-end justify-between flex-wrap">

                <BreadCrumb
                    title="Investments"
                    segments={[
                        { title: 'Dashboard', link: '/kirakira/dashboard' },
                        { title: 'Investments' }
                    ]}
                />

                <div className="flex items-center gap-y-2 gap-x-3 flex-wrap">

                    <Link href='investment/category'>
                        <Button className='bg-primary text-white' >Investment Category</Button>
                    </Link>

                    <Link href='investment/package'>
                        <Button className='bg-blue text-white' >Investment Package</Button>
                    </Link>

                </div>

            </div>

            <div className="flex-1 w-full flex flex-col min-w-0 break-words py-5 bg-white shadow-soft-xl rounded-lg bg-clip-border mt-4">

                <div className="px-5 border-b pb-3">
                    <div className="flex items-center flex-wrap gap-x-3 gap-y.1">
                        <p className="text-base text-black font-medium">Investments Transactions</p>
                        <div className="rounded-full py-0.5 px-3 bg-[#ECEAFB] text-[#5341CD] text-xs 2xl:text-sm tracking-tight">
                        </div>
                    </div>
                    <p className="text-dark/70 text-xs pt-1 sm:pt-0">Keep track of user transaction report</p>
                </div>

                <div className="pt-5 pb-1 text-xs">

                    <div className="px-5 border-b pb-5">
                        <DashboardFilter showStatusFilter={false} onFilterChange={handleFilterChange} placeholder='Search By Email' />
                    </div>

                    <div className="min-h-40 px-1 flex justify-center flex-col">

                        {loading ? (

                            <div className="flex justify-center items-center h-full">
                                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500">
                                </div>
                            </div>

                        ) : !transactions.length ? (
                            <Empty content="Transactions will appear here" />
                        ) : (
                            <>

                                <InvestmentTable admin={true} transactions={transactions} />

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

        </>
    )
}

export default InvestmentView