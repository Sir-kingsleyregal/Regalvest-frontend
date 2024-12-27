'use client'

import PreviousPage from '@/components/dashboard/PreviousPage'
import ContainerCard from '@/components/ui/cards/ContainerCard'
import React from 'react'
import stocks from '@/jsons/stock'
import StockTable from '@/components/dashboard/user/invest/stock/StockTable'
import Pagination from '@/components/dashboard/Pagination'

const page = ({ params }) => {

  const { slug } = params

  const filteredStock = stocks.filter(item => item.slug === slug);

  const investment = filteredStock.length ? filteredStock[0] : null;

  const { name, desc, datas } = investment

  return (
    <>

      <PreviousPage />

      <ContainerCard title={name} desc={desc}>

        <StockTable data={datas} />

        <Pagination />

      </ContainerCard>

    </>
  )
}

export default page