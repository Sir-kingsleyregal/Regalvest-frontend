'use client'

import BreadCrumb from '@/components/dashboard/admin/BreadCrumb'
import ContactTable from '@/components/dashboard/admin/table/ContactTable'
import TestimonialTable from '@/components/dashboard/admin/table/TestimonialTable'
import AddTestimonial from '@/components/dashboard/admin/testimonial/AddTestimonial'
import Empty from '@/components/dashboard/Empty'
import Button from '@/components/ui/buttons/Button'
import adminService from '@/services/adminService'
import React, { useEffect, useState } from 'react'

const page = () => {

  const [loading, setLoading] = useState(false)
  const [testimonials, setTestimonial] = useState([])

  const [open, setOpen] = useState(false)

  const fetchData = async () => {
    try {
      const response = await adminService.getTestimonial()
      setTestimonial(response?.rows);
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
          title="Testimonial"
          segments={[
            { title: 'Dashboard', link: '/kirakira/dashboard' },
            { title: 'Testimonial' }
          ]}
        />

        <Button onClick={() => setOpen(true)} className='bg-primary text-white' >Add Testimonial</Button>

      </div>

      <div className="flex-1 w-full flex flex-col min-w-0 break-words py-5 bg-white shadow-soft-xl rounded-lg bg-clip-border mt-4">

        <div className="pt-5 pb-1 text-xs">

          <div className="min-h-40 px-1 flex justify-center flex-col">

            {loading ? (

              <div className="flex justify-center items-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500">
                </div>
              </div>

            ) :

              !testimonials.length ? (

                <Empty content='Testimonial will appear here' />

              ) : (

                <>

                  <TestimonialTable datas={testimonials} fetchData={fetchData} />

                </>

              )}

          </div>

        </div>

      </div>

      <AddTestimonial fetchData={fetchData} open={open} setOpen={setOpen} />

    </>
  )
}

export default page