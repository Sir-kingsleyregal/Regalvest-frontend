'use client'

import BreadCrumb from '@/components/dashboard/admin/BreadCrumb';
import WalletTable from '@/components/dashboard/admin/table/WalletTable';
import Empty from '@/components/dashboard/Empty';
import Pagination from '@/components/dashboard/Pagination';
import adminService from '@/services/adminService';
import React, { useEffect, useState } from 'react'

const page = () => {

    const [wallets, setWallets] = useState([]);
    const [loading, setLoading] = useState(false)
    const [totalPages, setTotalPages] = useState(0)

    // PAGINATION
    const [params, setParams] = useState({
        page: 1,
        perPage: 50,
    });

    const handlePageChange = (newPage) => {
        setParams((prevSearchCriteria) => ({
            ...prevSearchCriteria,
            page: newPage,
        }));
    };

    const getWallets = async () => {
        setLoading(true)
        try {
            const response = await adminService.getWallets(params)
            setWallets(response.rows || []);
            setTotalPages(response.count)
        } catch (error) {

        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getWallets();
    }, [params]);


    return (
        <>

            <BreadCrumb
                title="Users"
                segments={[
                    { title: 'Dashboard', link: '/admin/dashboard' },
                    { title: 'Wallets' }
                ]}
            />

            <div className="mt-10 bg-white shadow-soft-xl rounded-lg bg-clip-border p-5 text-xs">

                {loading ? (

                    <div className="flex justify-center items-center h-full py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500">
                        </div>
                    </div>

                ) :

                    !wallets.length ? (

                        <div className="py-12">
                            <Empty content='No Wallet available' />
                        </div>

                    ) : (

                        <>

                            <WalletTable wallets={wallets} />

                            <Pagination
                                currentPage={params?.page}
                                totalItems={totalPages}
                                perPage={params?.perPage}
                                onPageChange={handlePageChange}
                            />


                        </>

                    )}

            </div>

        </>
    )
}

export default page