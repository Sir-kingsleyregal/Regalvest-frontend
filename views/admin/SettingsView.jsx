'use client'

import React, { useEffect, useState } from 'react'
import adminService from '../../services/adminService'
import BreadCrumb from '../../components/dashboard/admin/BreadCrumb'
import Empty from '../../components/dashboard/Empty'
import Button from '../../components/ui/buttons/Button'
import CompanyTable from '../../components/dashboard/admin/table/CompanyTable'
import UpdateCompanyModal from '../../components/dashboard/admin/UpdateCompanyModal'

const SettingsView = ({ session }) => {

    const { accessToken } = session?.user

    const [open, setOpen] = useState(false)

    const addSettings = () => {
        setOpen(true)
    }

    const [loading, setLoading] = useState(false)
    const [company, setCompany] = useState([])

    const fetchData = async () => {
        try {
            const response = await adminService.getSettings()
            setCompany(response?.data);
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
                    title="Settings"
                    segments={[
                        { title: 'Dashboard', link: '/kirakira/dashboard' },
                        { title: 'Settings' }
                    ]}
                />

                <Button onClick={addSettings} className='bg-primary text-white' >Update Company Data</Button>

            </div>


            <div className="mt-10 bg-white shadow-soft-xl rounded-lg bg-clip-border p-5 text-xs">

                {loading ? (

                    <div className="flex justify-center items-center h-full py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500">
                        </div>
                    </div>

                ) :

                    !company.length ? (

                        <div className="py-12">
                            <Empty content='No Company Details' />
                        </div>

                    ) : (

                        <>

                            <CompanyTable datas={company} />

                        </>

                    )}

            </div>

            <UpdateCompanyModal token={accessToken} open={open} fetchData={fetchData} setOpen={setOpen} data={company[0]} />

        </>
    )
}

export default SettingsView