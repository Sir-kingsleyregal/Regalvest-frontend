import AddIcon from '@/components/icons/AddIcon'
import BankIcon from '@/components/icons/BankIcon'
import TransferIcon from '@/components/icons/TransferIcon'
import React from 'react'

const WithdrawFundTransfer = () => {
    return (
        <div className="flex-1 w-full flex justify-between items-center min-w-0 break-words  bg-white shadow-soft-xl rounded-lg bg-clip-border lg:px-10 py-5 px-8">

            {/* WITHDRAW */}
            <div className="flex items-center flex-col space-y-2 cursor-pointer">

                <div className="bg-[#F1F3F5] p-2 sm:p-3.5 rounded-full flex items-center justify-center">
                    <BankIcon color='#28303F' width={18} height={18} />
                </div>

                <p className="text-xs font-medium">Withdraw</p>

            </div>

            {/* FUND */}
            <div className="flex items-center flex-col space-y-2 cursor-pointer">

                <div className="bg-success p-2 sm:p-3.5 rounded-full flex items-center justify-center">
                    <AddIcon color='#FFF' />
                </div>

                <p className="text-xs font-medium">Fund</p>

            </div>

            {/* TRANSER */}
            <div className="flex items-center flex-col space-y-2 cursor-pointer">

                <div className="bg-[#F1F3F5] p-2 sm:p-3.5 rounded-full flex items-center justify-center">
                    <TransferIcon color='#28303F' width={18} height={18} />
                </div>

                <p className="text-xs font-medium">Transfer</p>

            </div>


        </div>

    )
}

export default WithdrawFundTransfer