'use client'

import React, { useState, useRef } from 'react'
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/solid';
import countries from '@/jsons/country'
import { useClickOutside } from '@/lib';

const CountryDropdown = () => {

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState(countries[0]);

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleCountrySelect = (country) => {
        setSelectedCountry(country);
        toggleDropdown();
    };

    const countryMenu = useRef(null);

    useClickOutside(countryMenu, () => setIsDropdownOpen(false));

    return (
        <div ref={countryMenu} className="relative">

            <div
                onClick={toggleDropdown}
                className="flex cursor-pointer justify-center items-center font-medium text-slate-600 hover:text-slate-500 text-xs gap-x-2"
            >
                <img
                    src={selectedCountry.image}
                    className="sm:w-6 sm:h-6 w-5 h-5 rounded-full object-fill"
                    alt="country" />
                <span >{selectedCountry.short_name}</span>
                {isDropdownOpen ? (
                    <ChevronUpIcon className="h-3.5 w-3.5 text-black" />
                ) : (
                    <ChevronDownIcon className="h-3.5 w-3.5 text-black" />
                )}
            </div>


            <div className={`z-10 duration-300 ${isDropdownOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 pointer-events-none -translate-y-2'} -left-20 lg:left-0 top-8 bg-white divide-y divide-gray-100 rounded-lg shadow w-40 absolute`}>
                <ul className="py-2 text-sm text-gray-700 ">

                    {countries.map((country) => (

                        <li>
                            <a href='javascript:void(0)' onClick={() => handleCountrySelect(country)} className="flex cursor-pointer items-center gap-x-2 px-4 py-2 hover:bg-gray-100 "
                            >
                                <img className="w-5 border h-5 rounded-full object-fill"
                                    alt="country" src={country.image} />
                                {country.name}
                            </a>
                        </li>

                    ))}

                </ul>
            </div>

        </div>
    )
}

export default CountryDropdown