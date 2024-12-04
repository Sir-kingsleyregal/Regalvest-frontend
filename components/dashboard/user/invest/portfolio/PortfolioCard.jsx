import { formatCurrency } from '@/utils/formatCurrency'
import React from 'react'

const PortfolioCard = ({ item }) => {  

  const { total_amount_saved } = item

  return (
    <div className="border border-black/12 rounded-xl px-5 py-3 space-y-1 tracking-tight">

            <p className='text-gray-500 text-xs 2xl:text-sm capitalize '> { item?.package?.investment_category?.name } </p>

            <h2 className="text-sm 2xl:text-base font-bold text-black uppercase"> { item?.package?.name } </h2>

            <p className='text-success text-xs 2xl:text-sm '> { formatCurrency(total_amount_saved, item?.package?.currency) } </p>

    </div>
  )
}

export default PortfolioCard