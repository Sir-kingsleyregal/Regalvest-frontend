import React from 'react'
import Image from 'next/image'

const CompleteAccount = () => {
    return (
        <div className="relative flex items-center h-[160px] justify-between w-full rounded-lg bg-clip-border bg-[#2093F0] px-5 py-7">

            <div className="w-1/2 space-y-2">

                <p className="md:text-xl lg:text-2xl text-2xl leading-7 md:leading-5 lg:leading-7 tracking-tight text-white font-medium">Complete Account Setup</p>

                <button className="btn bg-white text-[#2093F0] py-1 font-medium text-xs">Finish</button>

            </div>

            <div className="w-1/2 absolute bottom-0 -right-5 md:-right-2 lg:-right-10">
                    <Image src='/images/dashboard/complete_account.png' width={150} height={150} className='object-fill w-32 md:w-32 lg:w-auto' />
            </div>

        </div>
    )
}

export default CompleteAccount