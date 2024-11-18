'use client'

import React, { useState, useRef } from 'react'
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/solid';
import { useClickOutside } from '@/lib';

const FiatWalletDropdown = ({ fiats = [], onSelectFiat }) => {
    
    const [open, setopen] = useState(false);
    const [selectedFiat, setselectedFiat] = useState(fiats.length > 0 ? fiats[0] : null);
    
    const toggleDropdown = () => {
        setopen(!open);
    };

    const handleFiatSelect = (fiat) => {
        setselectedFiat(fiat);
        toggleDropdown();
        onSelectFiat(fiat)
    };

    const fiatMenu = useRef(null);
    useClickOutside(fiatMenu, () => setopen(false));

    return (
        <div ref={fiatMenu} className="relative">
            
            <div onClick={toggleDropdown}
                className="flex cursor-pointer items-center font-medium text-slate-600 hover:text-slate-500 text-xs gap-x-2">
                <h5 className='text-sm text-black'> { selectedFiat?.name } </h5>
                {open ? (
                    <ChevronUpIcon className="h-3 w-3 text-black" />
                ) : (
                    <ChevronDownIcon className="h-3 w-3 text-black" />
                )}
            </div>


            <div className={`z-10 duration-300 max-h-60 overflow-y-auto w-full min-w-48 ${open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 pointer-events-none -translate-y-2'}  left-0 top-8 bg-white divide-y divide-gray-100 rounded-lg border w-auto absolute`}>
                <ul className="py-2 text-sm text-gray-700 space-y-1">

                    {fiats.map((fiat) => (

                        <li>
                            <a href='javascript:void(0)' onClick={() => handleFiatSelect(fiat)} className={`flex cursor-pointer items-center font-medium gap-x-2 px-4 py-2 text-xs hover:bg-gray-100 ${selectedFiat === fiat && 'bg-gray-100'} `}>
                                {fiat?.name}
                            </a>
                        </li>

                    ))}

                </ul>
            </div>

        </div>
    )
}

export default FiatWalletDropdown