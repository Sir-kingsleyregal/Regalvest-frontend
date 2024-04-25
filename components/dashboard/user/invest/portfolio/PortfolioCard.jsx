import React from 'react'

const PortfolioCard = ({ item }) => {

  const { type, plan, price } = item

  return (
    <div className="border border-black/12 rounded-xl px-5 py-3 space-y-1 tracking-tight">

            <p className='text-gray-500 text-xs 2xl:text-sm '> { type } </p>

            <h2 className="text-sm 2xl:text-base font-bold text-black uppercase"> { plan } </h2>

            <p className='text-success text-xs 2xltext-sm '> { price } </p>

    </div>
  )
}

export default PortfolioCard