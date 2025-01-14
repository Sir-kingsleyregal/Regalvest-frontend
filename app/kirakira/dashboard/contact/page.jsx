'use client'

import BreadCrumb from '@/components/dashboard/admin/BreadCrumb'
import ContactTable from '@/components/dashboard/admin/table/ContactTable'
import SubscriberTable from '@/components/dashboard/admin/table/SubscriberTable'
import DashboardFilter from '@/components/dashboard/DashboardFilter'
import Empty from '@/components/dashboard/Empty'
import Pagination from '@/components/dashboard/Pagination'
import adminService from '@/services/adminService'
import { removeEmptyFields } from '@/utils/EmptyFields'
import React, { useEffect, useState } from 'react'

const page = () => {

  const [loading, setLoading] = useState(false)
  const [contacts, setContacts] = useState([])
  const [totalPages, setTotalPages] = useState(0)

  // PAGINATION
  const [params, setParams] = useState({
    page: 1,
    perPage: 50,
    startDate: '',
    endDate: ''
  });

  const handleFilterChange = (filter) => {
    setParams((prevParams) => ({
      ...prevParams,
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

  const fetchData = async () => {
    try {
      const response = await adminService.getContacts(cleanedSearchCriteria)
      setContacts(response?.rows);
      setTotalPages(response?.count);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setLoading(true)
    fetchData()
  }, [params])

  return (
    <>

      <div className="flex items-end justify-between flex-wrap">

        <BreadCrumb
          title="Contacts List"
          segments={[
            { title: 'Dashboard', link: '/kirakira/dashboard' },
            { title: 'Contacts' }
          ]}
        />

      </div>

      <div className="flex-1 w-full flex flex-col min-w-0 break-words py-5 bg-white shadow-soft-xl rounded-lg bg-clip-border mt-4">

        <div className="pt-5 pb-1 text-xs">

          <div className="px-5 border-b pb-5">
            <DashboardFilter showSearch={false} onFilterChange={handleFilterChange} />
          </div>

          <div className="min-h-40 px-1 flex justify-center flex-col">

            {loading ? (

              <div className="flex justify-center items-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500">
                </div>
              </div>

            ) :

              !contacts.length ? (

                <Empty content='Contacts List will appear here' />

              ) : (

                <>

                  <ContactTable datas={contacts} fetchData={fetchData} />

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

export default page