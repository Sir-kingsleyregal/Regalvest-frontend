import Pagination from '@/components/dashboard/Pagination';
import Empty from '@/components/dashboard/Empty';
import SavingsTransactionTable from '@/components/dashboard/user/savings/SavingsTransactionTable';
import usersService from '@/services/usersService';
import { useEffect, useState } from 'react';

const SavingsTransaction = ({ token, refetch }) => {

    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(false)
    const [totalPages, setTotalPages] = useState(0)

    // PAGINATION
    const [params, setParams] = useState({
        page: 1,
        perPage: 10,
    });

    const handlePageChange = (newPage) => {
        setParams((prevSearchCriteria) => ({
            ...prevSearchCriteria,
            page: newPage,
        }));
    };

    const getTransaction = async () => {
        setLoading(true)
        try {
            const response = await usersService.getSavingsHistory(token, params)
            setTransactions(response.data?.rows || []);
            setTotalPages(response.data.count)
        } catch (error) {

        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        getTransaction();
    }, [params, refetch]);

    // useEffect(() => {
    //     if (refetch) {
    //         getTransaction();
    //     }
    // }, [refetch]);

    return (
        <div className="flex-1 w-full flex flex-col min-w-0 break-words py-5 bg-white shadow-soft-xl rounded-lg bg-clip-border mt-4">

            <div className="px-5 border-b pb-3">
                <div className="flex items-center flex-wrap gap-x-3 gap-y.1">
                    <p className="text-base text-black font-medium">Recent Savings Transactions</p>
                    <div className="rounded-full py-0.5 px-3 bg-[#ECEAFB] text-[#5341CD] text-xs 2xl:text-sm tracking-tight">
                    </div>
                </div>
                <p className="text-dark/70 text-xs pt-1 sm:pt-0">Keep track of user transaction report</p>
            </div>

            <div className="pt-5 pb-1 text-xs">

                <div className="min-h-40 px-1 flex justify-center flex-col">

                    {loading ? (

                        <div className="flex justify-center items-center h-full">
                            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500">
                            </div>
                        </div>

                    ) : !transactions.length ? (
                        <Empty content="Your transactions will appear here" />
                    ) : (
                        <>
                            <SavingsTransactionTable transactions={transactions} />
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

export default SavingsTransaction