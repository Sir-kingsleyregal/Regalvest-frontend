import React from 'react'
import AtmCard from '@/public/images/dashboard/atm_card.png'
import Image from 'next/image'

const VirtualCard = () => {
    return (
        <div className="w-full sm:w-[70%] m-auto flex flex-col items-center justify-center my-5">

            <Image src={AtmCard} height={222} width={348} className='object-fill' />

            <div className="pt-4 tracking-tight space-y-8 sm:space-y-5 flex items-center justify-center flex-col">

                <div className="grid grid-col-4"></div>

            </div>

        </div>
    )
}

export default VirtualCard