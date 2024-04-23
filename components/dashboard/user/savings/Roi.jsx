import ArrowIcon from '@/components/icons/ArrowIcon'
import EyeIcon from '@/components/icons/EyeIcon'
import React from 'react'

const Roi = () => {
    return (
        <div className="space-y-2 bg-white tracking-tight relative flex flex-col w-full p-5  rounded-lg bg-clip-border ">

            <div className="flex items-center justify-between">
                <h2 className='uppercase text-xs text-gray-500'>EXPECTED ROI</h2>
            </div>

            <div className="flex items-center gap-x-0.5 pt-2">
                <ArrowIcon color='#47D16C' />
                <h2 className='text-2xl sm:text-3xl text-primary font-medium tracking-tight euclid'>Up to 25% <span className='text-xs text-black/50'>Per Annum</span> </h2>
            </div>

        </div>
    )
}

export default Roi