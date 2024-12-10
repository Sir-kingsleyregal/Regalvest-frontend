'use client'

import ButtonOne from '@/components/ui/buttons/ButtonOne'
import DialogContainer from '@/components/ui/modals/Dialog'
import { XCircleIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import React from 'react'

const InvestmentModal = ({ open, setOpen, data }) => {

    const closeDialog = () => {
        setOpen(false)
    }


    return (
        <DialogContainer open={open} onClose={closeDialog} backdropClick={false} size="medium" >

            <div className="py-2">

                <div className="flex flex-col justify-start p-5 sm:px-8">

                    <div className="flex items-center justify-between border-b pb-4 mb-6">

                        <h2 className="font-semibold text-base"> {data.name} </h2>

                        <div className='cursor-pointer' onClick={closeDialog}>
                            <XCircleIcon className='h-8 w-8 text-[#D4D4D8]' />
                        </div>

                    </div>

                    <h2 className="font-semibold text-sm leading-5"> {data.desc} </h2>

                    <div className="border p-5 rounded-lg my-6 bg-[#F3EFFE]">

                        <h2 className="font-semibold text-sm sm:text-lg leading-5 pb-3 text-primary" > Total Target: NGN50,000.00 </h2>

                        <p className='text-sm text-black/80'>
                            Saving tips: Save NGN50,000.00 Monthly to achieve this target.
                        </p>

                    </div>

                    <div className="flex items-center">
                        <input type="checkbox" className="shrink-0 border-gray-200 rounded text-primary cursor-pointer w-4 h-4" id="remember" />
                        <label htmlFor="remember" className="text-xs text-dark/80 ml-2 font-medium tracking-tight">Accept <Link href='#' className='text-primary'>Terms and Conditions</Link> </label>
                    </div>

                </div>

                <div className="px-5 sm:px-8 border-t py-5">

                    <ButtonOne type='button' className='btn-primary' iconColor='text-primary' >
                        Proceed
                    </ButtonOne>

                </div>

            </div>

        </DialogContainer>
    )
}

export default InvestmentModal