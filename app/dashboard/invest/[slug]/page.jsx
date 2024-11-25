'use client'
import PreviousPage from '@/components/dashboard/PreviousPage'
import ContainerCard from '@/components/ui/cards/ContainerCard'
import React, { useState } from 'react'
import { EachElement } from '@/utils/Each'
import { useSelector } from 'react-redux'
import Empty from '@/components/dashboard/Empty'
import InvestmentCard from '@/components/dashboard/user/invest/InvestmentCard'

const page = ({ params }) => {

  const { slug } = params

  const { categories, plans, loading } = useSelector((state) => state.investment);

  // INVESTMENT CATEGORY
  const filteredInvestment = categories.filter(item => item.id === slug);
  const payload = filteredInvestment.length ? filteredInvestment[0] : null;
  const { name, desc } = payload || {};

  // INVESTMENT PLAN
  const packages = plans.filter((plan) => plan.investment_category_id === slug) || [];

  return (
    <>

      <PreviousPage />

      <ContainerCard title={name} desc={desc}>

        {loading ? (

          <div className="flex justify-center items-center h-full py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500">
            </div>
          </div>

        ) : !packages.length ? (

          <div className="py-12">
            <Empty content="No Investment Package Avaiable for this Invenstment Category" />
          </div>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <EachElement of={packages} render={(item, index) => (

              <InvestmentCard item={item} />

            )} />

          </div>

        )}

      </ContainerCard>

    </>
  )
}

export default page