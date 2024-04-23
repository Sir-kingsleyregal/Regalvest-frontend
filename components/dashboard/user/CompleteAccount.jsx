import React from 'react'
import Image from 'next/image'

const CompleteAccount = () => {
    return (
        <div className="relative flex items-center justify-between w-full rounded-lg bg-clip-border bg-[#2093F0] px-5 md:py-5 sm:py-10 py-8 2xl:py-8">

            <div className="w-1/2 space-y-2">

                <p className="text-xl leading-7 sm:leading-6 tracking-tight text-white font-medium">Complete Account Setup</p>

                <button className="btn bg-white text-[#2093F0] py-0.5 px-4 font-medium text-[11px]">Finish</button>

            </div>

            <div className="w-1/2 absolute bottom-0 -right-5 md:-right-2 lg:-right-10">
                <Image src='/images/dashboard/complete_account.png' width={150} height={150} className='object-fill w-28' />
            </div>

        </div>
    )
}

export default CompleteAccount