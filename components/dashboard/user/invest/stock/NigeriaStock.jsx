import React from 'react'
import StockCard from './StockCard'
import { ArrowRightIcon } from '@heroicons/react/24/solid'
import stocks from '@/jsons/nigeria-stock'
import { EachElement } from '@/utils/Each'
import Link from 'next/link'

const NigeriaStock = () => {
    return (
        <>

            <h2 className='text-base text-black font-medium capitalize'>Nigerian Stocks</h2>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-3 mt-5">

                <EachElement of={stocks} render={(item, index) => (
                    <StockCard item={item} />
                )} />

            </div>

            <Link href="stock/nigeria" className='flex items-center justify-center tracking-tight gap-x-2 text-primary text-xs font-semibold text-center mt-6'>
                <span>View all Nigerian Assets</span>
                <ArrowRightIcon className='h-4 w-4' />
            </Link>


        </>
    )
}

export default NigeriaStock