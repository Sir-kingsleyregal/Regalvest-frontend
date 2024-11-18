import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

const Spend = () => {

    return (
        <Link href='/dashboard/wallet' className="relative bg-[#FFD7F1] p-6 2xl:p-8 rounded-lg 2xl:space-y-1.5 tracking-tighter">

            <h2 className='text-base 2xl:text-lg font-semibold text-black'>Spend anytime anywhere</h2>
            <p className="text-xs 2xl:text-sm font-light">Get a free RegalVest care</p>

            <div className="pt-3">
                <Link className='text-xs font-bold underline-offset-1 underline text-black' href='/dashboard/wallet'>Get it now</Link>
            </div>

            <Image src='/images/dashboard/essentials/spend.png' height={125} width={235} className=' object-cover absolute bottom-0 right-0 w-40 sm:w-52' />

        </Link>
    )
}

export default Spend