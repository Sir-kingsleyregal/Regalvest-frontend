import React from 'react'
import AtmCard from '@/public/images/dashboard/debit_card.png'
import Image from 'next/image'
import BankIcon from '@/components/icons/BankIcon'
import { ChevronRightIcon } from '@heroicons/react/24/solid'
import cards from '@/jsons/cards'
import { EachElement } from '@/utils/Each'

const VirtualCard = () => {

    return (
        <div className="w-full sm:w-[90%] m-auto flex flex-col items-center justify-center my-5">

            <Image src={AtmCard} height={222} width={348} className='object-fill' alt='debit_card' />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3 sm:gap-5 m-auto mt-5 ">

                <EachElement of={cards} render={(item, index) => (

                    <div className="border border-black/10 bg-white p-3 justify-between text-dark flex items-center gap-x-2 rounded-lg w-full">

                        <div className="flex items-center gap-x-3">

                            <div className="bg-[#F1F3F5] p-2 rounded-full flex items-center justify-center">
                                <BankIcon color='#28303F' width={18} height={18} />
                            </div>

                            <p className="text-xs sm:text-sm font-medium"> {item} </p>

                        </div>

                        <ChevronRightIcon className='w-4 h-4' />

                    </div>

                )} />

            </div>


        </div>
    )
}

export default VirtualCard