'use client'

import { formatCurrency } from '@/utils/formatCurrency'
import React, { useState } from 'react'
import PortfolioSlider from './PortfolioSlider'

const PortfolioCard = ({ item }) => {

  const { total_amount_saved } = item

  const [open, setOpen] = useState(false)
  const [data, setData] = useState(null)

  const handleOpen = (item) => {
    setData(item)
    setOpen(true)
  }

  return (
    <>

      <div onClick={() => handleOpen(item)} className="border cursor-pointer border-black/12 rounded-xl px-5 py-3 space-y-1 tracking-tight">

        <p className='text-gray-500 text-xs 2xl:text-sm capitalize '> {item?.package?.investment_category?.name} </p>

        <h2 className="text-sm 2xl:text-base font-bold text-black uppercase"> {item?.package?.name} </h2>

        <p className='text-success text-xs 2xl:text-sm '> {formatCurrency(total_amount_saved, item?.package?.currency)} </p>

      </div>

      <PortfolioSlider open={open} setOpen={setOpen} data={data?.package} />

    </>
  )
}

export default PortfolioCard