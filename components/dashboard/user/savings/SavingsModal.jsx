'use client'

import ButtonOne from '@/components/ui/buttons/ButtonOne'
import DialogContainer from '@/components/ui/modals/Dialog'
import { XCircleIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import React from 'react'

const SavingsModal = ({ open, setOpen, data }) => {

    const closeDialog = () => {
        setOpen(false)
    }

    let color
    const bg = data?.bg
    let text

    if (bg === '#FFD7F1') {
        color = '#DE4897';
        text = 'text-black'
    } else if (bg === '#F1EDFE') {
        color = '#8E48EF'
        text = 'text-black'
    } else if (bg === '#EFF5F5') {
        color = '#1BB580'
        text = 'text-black'
    } else if (bg === '#E8F6FF') {
        color = '#2193F1'
        text = 'text-black'
    } else if (bg === '#42BD53') {
        color = '#FFFFFF'
        text = 'text-white'
    }
    return (
        <DialogContainer open={open} onClose={closeDialog} backdropClick={false} size="medium" >

            <div className="py-2">

                <div className="flex flex-col justify-start p-5 sm:px-8">

                    <div className="flex items-center justify-between border-b pb-4 mb-6">

                        <h2 className="font-semibold sm:text-lg"> {data.title} </h2>

                        <div className='cursor-pointer' onClick={closeDialog}>
                            <XCircleIcon className='h-8 w-8 text-[#D4D4D8]' />
                        </div>

                    </div>

                    <h2 className="font-semibold text-base leading-6"> {data.desc} </h2>

                    <div className="border p-5 rounded-lg my-6" style={{ backgroundColor: bg }}>

                        <h2 className="font-semibold text-sm sm:text-lg leading-5 pb-5" style={{ color: color }} > Total Target: NGN50,000.00 </h2>

                        <p className={`text-sm ${text} pb-2`}>
                            Saving tips: Save NGN50,000.00 Monthly to achieve this target.
                        </p>

                        <p className={`text-sm ${text} pb-2`}>
                            You can also top up at any time.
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

export default SavingsModal