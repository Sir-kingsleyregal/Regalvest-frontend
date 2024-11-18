import React from 'react'
import Spend from './essentials/Spend'
import EssentialCard from './essentials/EssentialCard'

const Essentials = () => {

    return (
        <div className="relative w-full flex flex-col min-w-0 break-words py-5 bg-white shadow-soft-xl rounded-lg bg-clip-border mt-3">

            <div className="px-5 border-b pb-3">

                <p className="text-base text-black font-medium">Overview</p>

            </div>

            <div className="pt-5 pb-1 px-5">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">

                    <Spend />

                    <EssentialCard link='savings' bg='bg-[#E6F9FF]' title='Explore Savings' desc='Lorem ipsum dolor sit amet consectetur.Lorem ipsum dolor sit amet consectetur.' img='/images/dashboard/essentials/saving.png' />

                    <EssentialCard link='invest' bg='bg-[#ECFBEC]' title='Explore Investment' desc='Lorem ipsum dolor sit amet consectetur.Lorem ipsum dolor sit amet consectetur.' img='/images/dashboard/essentials/invest.png' />

                </div>

            </div>

        </div>
    )
}

export default Essentials