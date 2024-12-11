'use client'

import BreadCrumb from '@/components/dashboard/admin/BreadCrumb'
import AddInvestmentPlan from '@/components/dashboard/admin/investment/AddInvestmentPlan'
import AddInvesmentCategory from '@/components/dashboard/admin/investment/category/AddInvesmentCategory'
import InvestmentPackageTable from '@/components/dashboard/admin/investment/InvestmentPackageTable'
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
    const [packages, setPackages] = useState([])

    const fetchData = async () => {
        try {
            const response = await adminService.getInvestmentPackages()
            setPackages(response.rows);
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
                    title="Investment Packages"
                    segments={[
                        { title: 'Dashboard', link: '/admin/dashboard' },
                        { title: 'Investments', link: '/admin/dashboard/investment' },
                        { title: 'Investment Packages' }
                    ]}
                />

                <Button onClick={handleAddPlan} className='bg-primary text-white' >Add Investment Package</Button>

            </div>

            <div className="mt-10 bg-white shadow-soft-xl rounded-lg bg-clip-border p-5 text-xs">

                {loading ? (

                    <div className="flex justify-center items-center h-full py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500">
                        </div>
                    </div>

                ) :

                    !packages.length ? (

                        <div className="py-12">
                            <Empty content='No Investment Package Available' />
                        </div>

                    ) : (

                        <>

                            <InvestmentPackageTable datas={packages} fetchData={fetchData} />

                        </>

                    )}

            </div>

            <AddInvestmentPlan open={addPlan} setOpen={setAddPlan} fetchData={fetchData} />

        </>
    )
}

export default page