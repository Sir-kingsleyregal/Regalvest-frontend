import React from 'react'
import Image from 'next/image';

const StockCard = ({ item }) => {

    const { logo, company, name, amount } = item
    
    return (
        <div className="p-3 rounded-lg border border-black/12 tracking-tight">

            <Image src={logo} height={45} width={45} className='object-fill mb-2' alt='Stock' />

            <p className='text-xs text-[#71717A] capitalize font-medium'> { company } </p>

            <h4 className="font-bold text-xs uppercase"> { name } </h4>

            <p className="text-xs text-success"> { amount } </p>

        </div>
    )
}

export default StockCard