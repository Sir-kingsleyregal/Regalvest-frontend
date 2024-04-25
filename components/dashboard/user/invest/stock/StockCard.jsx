import React from 'react'
import Access from '@/public/images/dashboard/invest/stocks/access.png'
import Image from 'next/image';

const StockCard = () => {
    
    return (
        <div className="p-3 rounded-lg space-y-0.5 border border-black/12 tracking-tight">

            <Image src={Access} height={45} width={45} className='object-cover' alt='Stock' />

            <p className='text-xs text-[#71717A] uppercase font-medium'>ACCESS BANK  PLC.</p>

            <h4 className="font-bold text-xs uppercase">ACCESS</h4>

            <p className="text-xs text-success">+NGN0 (00%)</p>

        </div>
    )
}

export default StockCard