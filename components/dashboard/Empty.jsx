import React from 'react'
import TransferIcon from '../icons/TransferIcon'

const Empty = ({ content }) => {
    return (
        <div className="flex items-center flex-col space-y-4 cursor-pointer">

            <div className="bg-[#F1F3F5] p-3.5 rounded-full flex items-center justify-center">
                <TransferIcon color='#28303F' width={18} height={18} />
            </div>

            <p className='text-xs 2xl:text-sm text-gray-400 text-center tracking-tight'> { content } </p>

        </div>
    )
}

export default Empty