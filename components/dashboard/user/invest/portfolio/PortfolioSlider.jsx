'use client'

import Slider from '@/components/ui/modals/Slider'
import { formatCurrency } from '@/utils/formatCurrency'
import React, { useEffect, useState } from 'react'

const PortfolioSlider = ({ open, setOpen, data }) => {

    const closeDialog = () => {
        setOpen(false)
    }

    const { name, desc, photo_url, currency, roi, duration, unit_price, min_price, max_price, investors, availability_status, document_title, payout_type, investment_type } = data || {}

    const [formattedUnitPrice, setFormattedUnitPrice] = useState('');
    const [formattedMinPrice, setFormattedMinPrice] = useState('');
    const [formattedMaxPrice, setFormattedMaxPrice] = useState('');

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

            <Slider open={open} setOpen={setOpen} onClose={closeDialog}>

                <div className="py-5 px-7">

                    <h2 className="font-semibold text-base capitalize"> {name} </h2>

                    <div className="border p-5 rounded-lg mt-3 space-y-4 mb-3 bg-[#EFF5F5]">

                        <p className='text-xs leading-5 text-[#1BB580]'> {desc} </p>

                    </div>

                </div>

                <div className="flex flex-wrap items-center justify-between gap-10 py-5 px-7">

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
                        <p className="text-success font-medium text-xs">  {investors} </p>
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

            </Slider>

        </>
    )
}

export default PortfolioSlider