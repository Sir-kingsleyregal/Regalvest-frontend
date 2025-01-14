'use client'

import React, { useEffect, useState } from 'react'
import adminService from '../../services/adminService'
import BreadCrumb from '../../components/dashboard/admin/BreadCrumb'
import Empty from '../../components/dashboard/Empty'
import FaqTable from '../../components/dashboard/admin/table/FaqTable'
import Button from '../../components/ui/buttons/Button'
import AddFaqModal from '../../components/dashboard/admin/faq/AddFaqModal'

const FaqView = ({ session }) => {

  const { accessToken } = session?.user

  const [addFaqOpen, setAddFaqOpen] = useState(false)

  const addFaq = () => {
    setAddFaqOpen(true)
  }

  const [loading, setLoading] = useState(false)
  const [faqs, setFaqs] = useState([])

  const fetchData = async () => {
    try {
      const response = await adminService.getFaq(accessToken)
      setFaqs(response?.data);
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
          title="Faqs"
          segments={[
            { title: 'Dashboard', link: '/kirakira/dashboard' },
            { title: 'Faqs' }
          ]}
        />

        <Button onClick={addFaq} className='bg-primary text-white' >Add Faq</Button>

      </div>


      <div className="mt-10 bg-white shadow-soft-xl rounded-lg bg-clip-border p-5 text-xs">

        {loading ? (

          <div className="flex justify-center items-center h-full py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500">
            </div>
          </div>

        ) :

          !faqs.length ? (

            <div className="py-12">
              <Empty content='No FAQ Available' />
            </div>

          ) : (

            <>

              <FaqTable datas={faqs} fetchData={fetchData} token={accessToken} />

            </>

          )}

      </div>

      <AddFaqModal token={accessToken} open={addFaqOpen} fetchData={fetchData} setOpen={setAddFaqOpen} />

    </>
  )
}

export default FaqView