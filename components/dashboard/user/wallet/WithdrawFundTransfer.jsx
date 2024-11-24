import AddIcon from '@/components/icons/AddIcon'
import BankIcon from '@/components/icons/BankIcon'
import TransferIcon from '@/components/icons/TransferIcon'
import React, { useState } from 'react'
import SwapModal from './SwapModal'
import WithdrawalModal from './withdrawal/WithdrawalModal'
import FundWalletModal from './fund/FundWalletModal'

const WithdrawFundTransfer = ({ token }) => {

    const [openS, setOpens] = useState(false)
    const [openW, setOpenW] = useState(false)
    const [openF, setOpenF] = useState(false)

    return (
        <>

            <div className="flex-1 w-full flex justify-between items-center min-w-0 break-words  bg-white shadow-soft-xl rounded-lg bg-clip-border lg:px-10 py-6 px-5">

                {/* WITHDRAW */}
                <div className="flex items-center flex-col space-y-2 cursor-pointer">

                    <div onClick={() => setOpenW(true)} className="bg-[#F1F3F5] p-2 md:p-3.5 rounded-full flex items-center justify-center">
                        <BankIcon color='#28303F' width={18} height={18} />
                    </div>

                    <p className="text-xs font-medium">Withdraw</p>

                </div>

                {/* FUND */}
                <div onClick={() => setOpenF(true)} className="flex items-center flex-col space-y-2 cursor-pointer">

                    <div className="bg-success p-2 md:p-3.5 rounded-full flex items-center justify-center">
                        <AddIcon color='#FFF' />
                    </div>

                    <p className="text-xs font-medium">Fund</p>

                </div>

                {/* TRANSER */}
                <div onClick={() => setOpens(true)} className="flex items-center flex-col space-y-2 cursor-pointer">

                    <div className="bg-[#F1F3F5] p-2 md:p-3.5 rounded-full flex items-center justify-center">
                        <TransferIcon color='#28303F' width={18} height={18} />
                    </div>

                    <p className="text-xs font-medium">Swap</p>

                </div>


            </div>

            <SwapModal  open={openS} setOpen={setOpens} token={token} />
            <WithdrawalModal open={openW} setOpen={setOpenW} token={token} />
            <FundWalletModal open={openF} setOpen={setOpenF} /> 

        </>
    )
}

export default WithdrawFundTransfer