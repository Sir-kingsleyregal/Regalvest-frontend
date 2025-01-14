'use client'

import BreadCrumb from '@/components/dashboard/admin/BreadCrumb'
import AddPlan from '@/components/dashboard/admin/plans/AddPlan'
import PlansTable from '@/components/dashboard/admin/table/PlansTable'
import Empty from '@/components/dashboard/Empty'
import Button from '@/components/ui/buttons/Button'
import adminService from '@/services/adminService'
import React, { useEffect, useState } from 'react'

const page = () => {

    const [addPlan, setAddPlan] = useState(false)

    const handleAddPlan = () => {
        setAddPlan(true)
    }

    const [loading, setLoading] = useState(false)
    const [plans, setPlans] = useState([])

    const fetchData = async () => {
        try {
            const response = await adminService.getSavingsPlan()
            setPlans(response);
        } catch (error) {
        } finally {
            setLoading(false);
        }

    }

    useEffect(() => {
        setLoading(true)
        fetchData()
    }, [])

    return (
        <>

            <div className="flex items-end justify-between flex-wrap">

                <BreadCrumb
                    title="Savings Plan"
                    segments={[
                        { title: 'Dashboard', link: '/kirakira/dashboard' },
                        { title: 'Savings', link: '/kirakira/dashboard/savings' },
                        { title: 'Savings Plan' }
                    ]}
                />

                <Button onClick={handleAddPlan} className='bg-primary text-white' >Add Savings Plan</Button>

            </div>

            <div className="mt-10 bg-white shadow-soft-xl rounded-lg bg-clip-border p-5 text-xs">

                {loading ? (

                    <div className="flex justify-center items-center h-full py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500">
                        </div>
                    </div>

                ) :

                    !plans.length ? (

                        <div className="py-12">
                            <Empty content='No Savings Plan Available' />
                        </div>

                    ) : (

                        <>

                            <PlansTable datas={plans} fetchData={fetchData} />

                        </>

                    )}

            </div>

            <AddPlan open={addPlan} setOpen={setAddPlan} fetchData={fetchData} />

        </>
    )
}

export default page