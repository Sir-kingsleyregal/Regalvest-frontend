'use client'
import { ArrowRightIcon } from '@heroicons/react/24/solid'
import React, { useEffect, useState } from 'react'
import InvestmentSlider from './InvestmentSlider';
import { formatCurrency } from '@/utils/formatCurrency';

const InvestmentCard = ({ item }) => {

    const { id, name, desc, photo_url, currency, roi, duration, unit_price, min_price, max_price, investors, availability_status, document_title, payout_type, investment_type } = item || {};

    const [packages, setPackage] = useState({})
    const [open, setOpen] = useState(false)

    const [formattedUnitPrice, setFormattedUnitPrice] = useState('');
    const [formattedMinPrice, setFormattedMinPrice] = useState('');
    const [formattedMaxPrice, setFormattedMaxPrice] = useState('');

    const handleSelect = (value) => {
        setPackage(value)
        setOpen(true)
    }

    useEffect(() => {
        if (currency && unit_price) {
            formatCurrency(unit_price, currency, setFormattedUnitPrice);
        }
        if (currency && min_price) {
            formatCurrency(min_price, currency, setFormattedMinPrice);
        }
        if (currency && max_price) {
            formatCurrency(max_price, currency, setFormattedMaxPrice);
        }
    }, [currency, unit_price, min_price, max_price]);

    return (
        <>

            <div className="rounded-lg p-4 bg-[#F6F7F9] tracking-tight">

                <div className="h-28 rounded-lg w-full" style={{ background: `url(${photo_url})`, backgroundRepeat: 'no-repeat', backgroundPosition: 'center', backgroundSize: 'cover' }} ></div>

                <div className="mt-4">

                    <h2 className="text-base text-black font-semibold pb-2.5 capitalize"> {name} </h2>

                    <p className="text-xs leading-[20px] text-black/70 min-h-36"> {desc} </p>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-y border-black/10 py-1.5 my-3">

                        {/* ROI */}
                        <div className="space-y-0.5 text-[11px]">
                            <h2 className='text-medium'>EXPECTED ROI</h2>
                            <div className="flex items-center gap-x-1.5">
                                <p className="text-success font-medium text-xs"> {roi}% </p>
                                <p>in {duration} Months</p>
                            </div>
                        </div>

                        {/* UNIT PRICE */}
                        {(unit_price !== null && unit_price !== undefined && unit_price !== '' && unit_price !== 0 && unit_price !== '0') && (
                            <div className="space-y-0.5 text-[11px]">
                                <h2 className='text-medium'>UNIT PRICE</h2>
                                <p className="text-success font-medium text-xs"> {formattedUnitPrice} </p>
                            </div>
                        )}

                        {/* MIN PRICE */}
                        {(min_price !== null && min_price !== undefined && min_price !== '' && min_price !== 0 && min_price !== '0') && (
                            <div className="space-y-0.5 text-[11px]">
                                <h2 className='text-medium'>MIN PRICE</h2>
                                <p className="text-success font-medium text-xs"> {formattedMinPrice} </p>
                            </div>
                        )}

                        {/* MAX PRICE */}
                        {(max_price !== null && max_price !== undefined && max_price !== '' && max_price !== 0 && max_price !== '0') && (
                            <div className="space-y-0.5 text-[11px]">
                                <h2 className='text-medium'>MAX PRICE</h2>
                                <p className="text-success font-medium text-xs"> {formattedMaxPrice} </p>
                            </div>
                        )}

                        {/* DOCUMENT TITLE */}
                        {document_title && (
                            <div className="space-y-0.5 text-[11px]">
                                <h2 className='text-medium'>DOCUMENT TITLE</h2>
                                <p className="text-success font-medium text-xs"> {document_title} </p>
                            </div>
                        )}

                        {/* PAYOUT TYPE */}
                        {payout_type && (
                            <div className="space-y-0.5 text-[11px]">
                                <h2 className='text-medium'>PAYOUT TYPE</h2>
                                <p className="text-success font-medium text-xs"> {payout_type} </p>
                            </div>
                        )}

                        {/* INVESTORS */}
                        <div className="space-y-0.5 text-[11px]">
                            <h2 className='text-medium'>INVESTORS</h2>
                            <p className="text-success font-medium text-xs">  {investors.toLocaleString()} </p>
                        </div>

                        {/* INVESTMENT TYPE */}
                        {investment_type && (
                            <div className="space-y-0.5 text-[11px]">
                                <h2 className='text-medium'>INVESTMENT TYPE</h2>
                                <p className="text-success font-medium text-xs"> {investment_type} </p>
                            </div>
                        )}

                        {/* STATUS */}
                        {availability_status && (
                            <div className="space-y-0.5 text-[11px]">
                                <h2 className='text-medium'>STATUS</h2>
                                <p className={`${availability_status !== 'Available' ? 'text-red-600' : 'text-success'} font-medium text-xs`}> {availability_status} </p>
                            </div>
                        )}

                    </div>


                    <button onClick={() => handleSelect(item)}
                        disabled={availability_status !== 'Available'}
                        className={`flex items-center gap-x-2 text-primary text-xs font-medium 
                ${availability_status === 'Available' ? 'cursor-pointer' : 'cursor-not-allowed'} 
                disabled:opacity-50`} >
                        Invest now
                        <ArrowRightIcon className="h-4 w-4" />
                    </button>


                </div>

            </div>

            <InvestmentSlider open={open} setOpen={setOpen} data={packages} />

        </>
    )
}

export default InvestmentCard