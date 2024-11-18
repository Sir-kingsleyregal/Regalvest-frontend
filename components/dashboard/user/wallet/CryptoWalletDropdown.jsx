'use client'

import React, { useState, useRef } from 'react'
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/solid';
import { useClickOutside } from '@/lib';

const CryptoWalletDropdown = ({ cryptos = [], onSelectCrypto  }) => {

    const [open, setopen] = useState(false);
    const [selectedCrypto, setselectedCrypto] = useState(cryptos.length > 0 ? cryptos[0] : null);

    const toggleDropdown = () => {
        setopen(!open);
    };

    const handlecryptoSelect = (crypto) => {
        setselectedCrypto(crypto);
        toggleDropdown();
        onSelectCrypto(crypto)
    };

    const cryptoMenu = useRef(null);
    useClickOutside(cryptoMenu, () => setopen(false));

    return (
        <div ref={cryptoMenu} className="relative">

            <div onClick={toggleDropdown}
                className="flex cursor-pointer items-center font-medium text-slate-600 hover:text-slate-500 text-xs gap-x-2">
                <h5 className='text-sm text-black'> {selectedCrypto?.name} </h5>
                {open ? (
                    <ChevronUpIcon className="h-3 w-3 text-black" />
                ) : (
                    <ChevronDownIcon className="h-3 w-3 text-black" />
                )}
            </div>


            <div className={`z-10 duration-300 max-h-60 overflow-y-auto w-full min-w-48 ${open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 pointer-events-none -translate-y-2'}  left-0 top-8 bg-white divide-y divide-gray-100 rounded-lg border w-auto absolute`}>
                <ul className="py-2 text-sm text-gray-700 space-y-1">

                    {cryptos.map((crypto) => (

                        <li>
                            <a href='javascript:void(0)' onClick={() => handlecryptoSelect(crypto)} className={`flex cursor-pointer items-center font-medium gap-x-2 px-4 py-2 text-xs hover:bg-gray-100 ${selectedCrypto === crypto && 'bg-gray-100'} `}>
                                {crypto.name}
                            </a>
                        </li>

                    ))}

                </ul>
            </div>

        </div>
    )
}

export default CryptoWalletDropdown