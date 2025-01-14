'use client'

import BreadCrumb from '@/components/dashboard/admin/BreadCrumb'
import AddInvesmentCategory from '@/components/dashboard/admin/investment/category/AddInvesmentCategory'
import InvestmentCategoryTable from '@/components/dashboard/admin/table/InvestmentCategoryTable'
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
    const [categories, setCategories] = useState([])

    const fetchData = async () => {
        try {
            const response = await adminService.getInvestmentCategory()
            setCategories(response.rows);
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
                    title="Investment Category"
                    segments={[
                        { title: 'Dashboard', link: '/kirakira/dashboard' },
                        { title: 'Investments', link: '/kirakira/dashboard/investment' },
                        { title: 'Investment Category' }
                    ]}
                />

                <Button onClick={handleAddPlan} className='bg-primary text-white' >Add Investment Category</Button>

            </div>

            <div className="mt-10 bg-white shadow-soft-xl rounded-lg bg-clip-border p-5 text-xs">

                {loading ? (

                    <div className="flex justify-center items-center h-full py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500">
                        </div>
                    </div>

                ) :

                    !categories.length ? (

                        <div className="py-12">
                            <Empty content='No Investment Category Available' />
                        </div>

                    ) : (

                        <>

                            <InvestmentCategoryTable datas={categories} fetchData={fetchData} />

                        </>

                    )}

            </div>

            <AddInvesmentCategory open={addPlan} setOpen={setAddPlan} fetchData={fetchData} />

        </>
    )
}

export default page