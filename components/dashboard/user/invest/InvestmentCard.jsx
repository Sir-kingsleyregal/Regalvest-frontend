import { ArrowRightIcon } from '@heroicons/react/24/solid'
import React from 'react'

const InvestmentCard = () => {
    return (
        <div className="rounded-lg p-4 bg-[#F6F7F9] tracking-tight">

            <div className="h-28 rounded-lg w-full" style={{ background: `url('/images/dashboard/invest/estate_1.png')`, backgroundRepeat: 'no-repeat', backgroundPosition: 'center', backgroundSize: 'cover' }} ></div>

            <div className="mt-4">

                <h2 className="text-base text-black font-semibold pb-2.5">Maize Farm</h2>

                <p className="text-xs leading-[20px] text-black/70">Lorem ipsum dolor sit amet consectetur. Et at leo amet turpis at mauris. Condimentum enim tincidunt odio nec est leo lectus mi auctor. Hac magna at adipiscing elementum sollicitudin. Orci pellentesque urna massa curabitur pellentesque maecenas. In risus dictumst vitae lacinia tortor elementum sed malesuada faucibus.
                    Tincidunt sed auctor blandit blandit. Non tellus a enim suspendisse neque suspendisse.</p>

                <div className="flex flex-wrap items-center justify-between gap-4 border-y border-black/10 py-1.5 my-3">

                    {/* ROI */}
                    <div className="space-y-0.5 text-[11px]">
                        <h2 className='text-medium'>EXPECTED ROI</h2>
                        <div className="flex items-center gap-x-4">
                            <p className="text-success font-medium text-xs">?%</p>
                            <p>in 12-36 Months</p>
                        </div>
                    </div>

                    {/* PRICE */}
                    <div className="space-y-0.5 text-[11px]">
                        <h2 className='text-medium'>PRICE</h2>
                        <p className="text-success font-medium text-xs">$3,0000</p>
                    </div>

                    {/* INVESTORS */}
                    <div className="space-y-0.5 text-[11px]">
                        <h2 className='text-medium'>INVESTORS</h2>
                        <p className="text-success font-medium text-xs">1000</p>
                    </div>

                    {/* INVESTORS */}
                    <div className="space-y-0.5 text-[11px]">
                        <h2 className='text-medium'>STATUS</h2>
                        <p className="text-success font-medium text-xs">Available</p>
                    </div>

                </div>

                <button className="flex items-center gap-x-2 text-primary text-xs font-medium">
                    Invest now
                    <ArrowRightIcon className='h-4 w-4' />
                </button>

            </div>

        </div>
    )
}

export default InvestmentCard