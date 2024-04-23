import ArrowIcon from '@/components/icons/ArrowIcon'
import EyeIcon from '@/components/icons/EyeIcon'
import React from 'react'
import CryptoWalletDropdown from './CryptoWalletDropdown'

const CrytoWallet = () => {
  return (
    <div className="space-y-2 bg-white tracking-tight relative flex flex-col w-full p-5  rounded-lg bg-clip-border ">

      <div className="flex items-center justify-between">
        <h2 className='uppercase text-xs text-gray-500'>Crypto Wallet</h2>
        <div className="cursor-pointer">
          <EyeIcon color='#8E48EF' height={23} width={23} />
        </div>
      </div>

      <CryptoWalletDropdown />

      <div className="flex items-center gap-x-0.5 pt-2">
        <ArrowIcon color='#47D16C' />
        <h2 className='text-2xl sm:text-3xl font-semibold euclid'>₦2,768.99</h2>
      </div>

    </div>
  )
}

export default CrytoWallet