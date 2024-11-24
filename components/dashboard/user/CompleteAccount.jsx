import React from 'react'
import Image from 'next/image'
import CompleteAccountImage from '@/public/images/dashboard/complete_account.svg'
import Link from 'next/link'

const CompleteAccount = () => {

    return (
        <div className="relative flex items-center justify-between w-full rounded-lg bg-clip-border bg-[#1BB580] px-5 py-3">

            <div className="w-full space-y-2">

                <p className="text-lg sm:text-2xl lg:text-xl 2xl:text-2xl md:text-lg md:leading-5 leading-6 tracking-tight text-white">Complete <br /> Account Setup</p>

                <Link href='settings'>
                <button className="btn bg-white text-black py-2 rounded-lg px-3 font-medium text-xs">Complete now</button>
                </Link>

            </div>

            <div className="w-full bg-white flex items-center justify-center p-3 rounded-lg">
                <Image src={CompleteAccountImage} width={139} height={79} className='w-36 sm:w-40' />
            </div>

        </div>
    )
}

export default CompleteAccount