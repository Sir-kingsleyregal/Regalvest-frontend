import { formatCurrency } from '@/utils/formatCurrency';
import React from 'react'

const SavingsCard = ({ bg, title, desc, onClick, currency, totalAmountSaved }) => {

    let color
    let text

    if (bg === '#FFD7F1') {
        color = '#DE4897';
        text = 'text-black'
    } else if (bg === '#F1EDFE') {
        color = '#8E48EF'
        text = 'text-black'
    } else if (bg === '#EFF5F5') {
        color = '#1BB580'
        text = 'text-black'
    } else if (bg === '#E8F6FF') {
        color = '#2193F1'
        text = 'text-black'
    } else if (bg === '#42BD53') {
        color = '#FFFFFF'
        text = 'text-white'
    }


    return (
        <div onClick={onClick} className='flex-1  relative p-8 2xl:p-10 h-[250px] rounded-lg tracking-tighter cursor-pointer' style={{ backgroundColor: bg }}>

            <div className="pb-5">

                <h2 className='text-lg 2xl:text-xl font-semibold text-black pb-2 capitalize' style={{ color: color }}> {title} </h2>

                <p className={`text-xs 2xl:text-sm leading-[17.5px] ${text} `}> {desc} </p>

            </div>

            <h2 className={`text-3xl font-bold text-black absolute bottom-7  ${text}`}> { formatCurrency(totalAmountSaved, currency)} </h2>

        </div>
    )
}

export default SavingsCard