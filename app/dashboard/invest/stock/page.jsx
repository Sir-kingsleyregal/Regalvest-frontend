import PreviousPage from '@/components/dashboard/PreviousPage'
import ForeignStock from '@/components/dashboard/user/invest/stock/ForeignStock'
import NigeriaStock from '@/components/dashboard/user/invest/stock/NigeriaStock'
import ContainerCard from '@/components/ui/cards/ContainerCard'
import React from 'react'

const page = () => {
  return (
    <>

      <PreviousPage />

      <ContainerCard title="Stock" desc="We help you invest and manage your money into a portfolio of expertly selected US stocks based on their long-term growth opportunities and quality earnings">

        {/* NIGERIA STOCK */}
        <NigeriaStock />
        
        <hr className="w-full my-8" />

        {/* FOREIGN STOCKS */}
        <ForeignStock />

      </ContainerCard>

    </>
  )
}

export default page