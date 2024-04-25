import React from 'react'
import StockCard from './StockCard'

const NigeriaStock = () => {
    return (
        <>

            <h2 className='text-base text-black font-medium capitalize'>Nigerian Stocks</h2>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-3 mt-5">

                <StockCard />

                <StockCard />

                <StockCard />

                <StockCard />

                <StockCard />

            </div>

        </>
    )
}

export default NigeriaStock