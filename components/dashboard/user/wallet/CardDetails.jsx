import React from 'react'
import MasterCard from '@/public/images/dashboard/mastercard.png'
import Image from 'next/image';

const CardDetails = () => {

    return (
        <div className="flex-1 w-full flex flex-col min-w-0 break-words py-5 bg-white shadow-soft-xl rounded-lg bg-clip-border">

            <div className="px-5 border-b pb-3">
                <p className="text-base text-black font-medium">Card Details</p>
            </div>

            <div className="pt-5 pb-1 px-5 text-xs">

                <div className="flex flex-wrap sm:flex-nowrap items-start border rounded-lg py-2 px-3 gap-4">

                        <div className="border border-[#F2F4F7] rounded-lg px-2 py-2 flex items-center justify-center">
                            <Image src={MasterCard} height={19} width={30} className='object-cover w-9' />
                        </div>

                        <div className="bg-[#F1F3F5] p-4 w-full rounded-lg flex items-center sm:justify-between tracking-tight flex-wrap gap-5">

                                <div className="flex flex-col space-y-0.5 sm:space-y-3">
                                    <p className="text-[11px] lg:text-sm uppercase">NUMBER</p>
                                    <h2 className='text-xs lg:text-base font-semibold'>*************1828</h2>
                                </div>

                                <div className="flex flex-col space-y-0.5 sm:space-y-3">
                                    <p className="text-[11px] lg:text-sm uppercase">EXPIRE DATE</p>
                                    <h2 className='text-xs lg:text-base font-semibold'>08/27</h2>
                                </div>

                                <div className="flex flex-col space-y-0.5 sm:space-y-3">
                                    <p className="text-[11px] lg:text-sm uppercase">CVC</p>
                                    <h2 className='text-xs lg:text-base font-semibold'>***</h2>
                                </div>

                                <div className="flex flex-col space-y-0.5 sm:space-y-3">
                                    <p className="text-[11px] lg:text-sm uppercase">STATUS</p>
                                    <h2 className='text-xs lg:text-base font-semibold'>Active</h2>
                                </div>

                        </div>

                </div>

            </div>

        </div>
    )
}

export default CardDetails