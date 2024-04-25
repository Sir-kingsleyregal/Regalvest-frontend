'use client'
import { ArrowRightIcon } from '@heroicons/react/24/solid'
import React, { useState } from 'react'
import InvestmentSlider from './InvestmentSlider';

const InvestmentCard = ({ item }) => {

    const { name, desc, roi, price, months, investors, status, image } = item;

    const [ packages, setPackage ] = useState({})
    const [ open, setOpen ] = useState(false)

    const handleSelect = (value) => {
        setPackage(value)
        setOpen(true)
    }

    return (
        <>

        <div className="rounded-lg p-4 bg-[#F6F7F9] tracking-tight">

            <div className="h-28 rounded-lg w-full" style={{ background: `url(${image})`, backgroundRepeat: 'no-repeat', backgroundPosition: 'center', backgroundSize: 'cover' }} ></div>

            <div className="mt-4">

                <h2 className="text-base text-black font-semibold pb-2.5"> { name } </h2>

                <p className="text-xs leading-[20px] text-black/70 min-h-36"> { desc } </p>
 
                <div className="flex flex-wrap items-center justify-between gap-4 border-y border-black/10 py-1.5 my-3">

                    {/* ROI */}
                    <div className="space-y-0.5 text-[11px]">
                        <h2 className='text-medium'>EXPECTED ROI</h2>
                        <div className="flex items-center gap-x-4">
                            <p className="text-success font-medium text-xs"> { roi } </p>
                            <p>in { months } Months</p>
                        </div>
                    </div>

                    {/* PRICE */}
                    <div className="space-y-0.5 text-[11px]">
                        <h2 className='text-medium'>PRICE</h2>
                        <p className="text-success font-medium text-xs"> { price } </p>
                    </div>

                    {/* INVESTORS */}
                    <div className="space-y-0.5 text-[11px]">
                        <h2 className='text-medium'>INVESTORS</h2>
                        <p className="text-success font-medium text-xs"> { investors } </p>
                    </div>

                    {/* INVESTORS */}
                    <div className="space-y-0.5 text-[11px]">
                        <h2 className='text-medium'>STATUS</h2>
                        <p className={`${status == 'Sold out' ? 'text-red-600' : 'text-success'} font-medium text-xs`}> { status } </p>
                    </div>

                </div>

                <button onClick={() => handleSelect(item)} disabled={status == 'Sold out'} className={`${status == 'Sold out' ? 'cursor-not-allowed' : 'cursor-pointer'} flex items-center gap-x-2 text-primary text-xs font-medium disabled:opacity-50`}>
                    Invest now
                    <ArrowRightIcon className='h-4 w-4' />
                </button>

            </div>

        </div>

        <InvestmentSlider open={open} setOpen={setOpen} data={packages} />

        </>
    )
}

export default InvestmentCard