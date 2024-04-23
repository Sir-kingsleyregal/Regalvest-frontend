'use client'

import React, { useState, useRef, useEffect } from 'react'
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/solid';
import cryptos from '@/jsons/crypto'

const CryptoWalletDropdown = () => {

    const [open, setopen] = useState(false);
    const [selectedCrypto, setselectedCrypto] = useState(cryptos[0]);

    const toggleDropdown = () => {
        setopen(!open);
    };

    const handlecryptoSelect = (crypto) => {
        setselectedCrypto(crypto);
        toggleDropdown();
    };

    // ONCLICK OUTSIDE
    const cryptoMenu = useRef(null);

    // Close the mega menu when clicking outside of it
    const handleClickOutside = (event) => {
        if (cryptoMenu.current && !cryptoMenu.current.contains(event.target)) {
            setopen(false);
        }
    };

    useEffect(() => {
        // Add event listener to detect clicks outside of the mega menu
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            // Remove the event listener when the component unmounts
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div ref={cryptoMenu} className="relative">
            
            <div
                onClick={toggleDropdown}
                className="flex cursor-pointer items-center font-medium text-slate-600 hover:text-slate-500 text-xs gap-x-2"
            >
                <img
                    src={selectedCrypto?.image}
                    className="h-4 w-4 rounded-full object-fill"
                    alt="Fait Wallet"
                />
                <h5 className='text-sm text-black'> { selectedCrypto?.name } </h5>
                {open ? (
                    <ChevronUpIcon className="h-3 w-3 text-black" />
                ) : (
                    <ChevronDownIcon className="h-3 w-3 text-black" />
                )}
            </div>


            <div className={`z-10 duration-300 ${open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 pointer-events-none -translate-y-2'}  left-0 top-8 bg-white divide-y divide-gray-100 rounded-lg border w-auto absolute`}>
                <ul className="py-2 text-sm text-gray-700 space-y-1">

                    {cryptos.map((crypto) => (

                        <li>
                            <a href='javascript:void(0)' onClick={() => handlecryptoSelect(crypto)} className={`flex cursor-pointer items-center font-medium gap-x-2 px-4 py-2 text-xs hover:bg-gray-100 ${selectedCrypto === crypto && 'bg-gray-100'} `}
                            >
                                <img className="w-5 border h-5 rounded-full object-fill"
                                    alt="crypto" src={crypto?.image} />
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