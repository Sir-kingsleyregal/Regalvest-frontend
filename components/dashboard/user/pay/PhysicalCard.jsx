import React from 'react'
import AtmCard from '@/public/images/dashboard/debit_card.png'
import Image from 'next/image'
import BankIcon from '@/components/icons/BankIcon'
import Link from 'next/link'
import ButtonOne from '@/components/ui/buttons/ButtonOne'

const PhysicalCard = () => {

    return (
        <div className="w-full sm:w-[70%] m-auto flex flex-col items-center justify-center my-5">

            <Image src={AtmCard} height={222} width={348} className='object-fill' alt='debit_card' />

            <div className="pt-4 tracking-tight space-y-8 sm:space-y-5 flex items-center justify-center flex-col">

                <div className="flex items-center gap-x-4 cursor-pointer">

                    <div className="bg-[#F1F3F5] p-3 rounded-full flex items-center justify-center">
                        <BankIcon color='#28303F' width={18} height={18} />
                    </div>

                    <p className="text-sm sm:text-base font-medium"> <span className="text-success">Free</span> Application, <span className="text-success">Zero</span> cost for ATM withdrawal and maintenance</p>

                </div>

                <div className="flex items-center gap-x-4 cursor-pointer">

                    <div className="bg-[#F1F3F5] p-3 rounded-full flex items-center justify-center">
                        <BankIcon color='#28303F' width={18} height={18} />
                    </div>

                    <p className="text-sm sm:text-base font-medium"> You can spend both <span className="text-success">fiat</span> and <span className="text-success">crypto</span> </p>

                </div>

                <div className="flex items-center gap-x-4 cursor-pointer">

                    <div className="bg-[#F1F3F5] p-3 rounded-full flex items-center justify-center">
                        <BankIcon color='#28303F' width={18} height={18} />
                    </div>

                    <p className="text-sm sm:text-base font-medium"> Flexible spending with <span className="text-success">10%</span> annual interest</p>

                </div>

                <div className="flex items-center pt-4 tracking-tight pb-6">
                    <input type="checkbox" className="shrink-0 border-gray-200 rounded text-primary cursor-pointer w-5 h-5" id="remember" />
                    <label htmlFor="remember" className="text-sm text-dark/80 ml-2 font-medium tracking-tight">Click the button below to accept <Link href='#' className='text-success'> Terms & Conditions  </Link> </label>
                </div>

                <ButtonOne type='button' className='btn-primary w-full sm:w-[450px]' iconColor='text-primary' >
                    Get It Now
                </ButtonOne>

            </div>

        </div>
    )
}

export default PhysicalCard