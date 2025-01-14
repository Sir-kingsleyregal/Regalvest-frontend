'use client'

import BreadCrumb from '@/components/dashboard/admin/BreadCrumb'
import UserView from '@/components/dashboard/admin/user/UserView'
import Empty from '@/components/dashboard/Empty'
import adminService from '@/services/adminService'
import React, { useEffect, useState } from 'react'

const page = ({ params }) => {

    const { id } = params

    const [user, setUser] = useState(null)
    
    const [loading, setLoading] = useState(false)

    const fetchData = async () => {
        const data = {
            id
        };
        const response = await adminService.getUserDetail(data)
        setUser(response.rows[0]);
        setLoading(false)
    };

    useEffect(() => {
        setLoading(true)
        fetchData();
    }, [id]);

    return (
        <>

            <BreadCrumb
                title="Users"
                segments={[
                    { title: 'Dashboard', link: '/kirakira/dashboard' },
                    { title: 'Users', link: '/kirakira/dashboard/user' },
                    { title: 'Users Details,' }
                ]}
            />


            <div className="mt-10 bg-white shadow-soft-xl rounded-lg p-5 text-xs">

                {loading ? (

                    <div className="flex justify-center items-center h-full py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500">
                        </div>
                    </div>

                ) :

                    !user ? (

                        <div className="py-12">
                            <Empty content='No User found' />
                        </div>

                    ) : (

                        <UserView user={user} fetchData={fetchData} />

                    )}

            </div>

        </>
    )
}

export default page