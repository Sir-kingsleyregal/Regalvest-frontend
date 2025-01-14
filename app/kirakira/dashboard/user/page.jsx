'use client'

import BreadCrumb from '@/components/dashboard/admin/BreadCrumb'
import UsersTable from '@/components/dashboard/admin/table/UsersTable';
import DashboardFilter from '@/components/dashboard/DashboardFilter';
import Empty from '@/components/dashboard/Empty';
import Pagination from '@/components/dashboard/Pagination';
import adminService from '@/services/adminService';
import React, { useEffect, useState } from 'react'

const page = () => {

  const statuses = ['all', 'pending', 'approved'];

  const [selectedFilters, setSelectedFilters] = useState({ status: statuses[0] });
  const active = statuses[0]
  const activeTab = selectedFilters.status
  const handleFilterChange = (filter) => {
    setSelectedFilters((prevFilters) => ({ ...prevFilters, ...filter }));
  };

  const [users, setUsers] = useState([]);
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

  const getUsers = async () => {
    setLoading(true)
    try {
      const response = await adminService.getUser(params)
      setUsers(response?.rows || []);
      setTotalPages(response.count)
    } catch (error) {

    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getUsers();
  }, [params]);

  useEffect(() => {
    const { status } = selectedFilters;

    const newParams = {
      ...params,
      page: 1,
    };

    if (status === 'pending') {
      newParams.approved = false;
    } else if (status === 'approved') {
      newParams.approved = true;
    } else {
      delete newParams.approved;
    }

    setParams((prevParams) => {
      const hasChanged = JSON.stringify(prevParams) !== JSON.stringify(newParams);
      return hasChanged ? newParams : prevParams;
    });
  }, [selectedFilters]);

  return (
    <>

      <BreadCrumb
        title="Users"
        segments={[
          { title: 'Dashboard', link: '/kirakira/dashboard' },
          { title: 'Users' }
        ]}
      />

      <div className="mt-10 bg-white shadow-soft-xl rounded-lg bg-clip-border p-5 text-xs">

        <div className="border-b pb-5">
          <DashboardFilter active={active} statuses={statuses} onFilterChange={handleFilterChange} />
        </div>

        {loading ? (

          <div className="flex justify-center items-center h-full py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500">
            </div>
          </div>

        ) :

          !users.length ? (

            <div className="py-12">
              <Empty content='No Users Yet' />
            </div>

          ) : (

            <>

              <UsersTable users={users} />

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