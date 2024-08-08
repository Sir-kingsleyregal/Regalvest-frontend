'use client'

import React, { useState, useRef } from 'react'
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/solid';
import { useClickOutside } from '@/lib';
import languages from '@/jsons/languages'

const LanguageDropdown = () => {

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [language, setLanguage] = useState(languages[0]);

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleLanguageSelect = (language) => {
        setLanguage(language);
        toggleDropdown();
    };

    const languageMenu = useRef(null);

    useClickOutside(languageMenu, () => setIsDropdownOpen(false));

    return (
        <div ref={languageMenu} className="relative">

            <div onClick={toggleDropdown}
                className="flex cursor-pointer justify-center items-center font-medium text-slate-600 hover:text-slate-500 text-xs gap-x-2">

                {language.name === 'Global' ? (
                    <img src={language.icon} 
                        className="w-4 h-4"
                        alt="Global Icon" />
                ) : (
                    <img src={`/images/language.svg`}
                        className="w-5 h-5"
                        alt={`${language.name} Flag`} />
                )}

                <span className='capitalize'>{language.shortname}</span>

                {isDropdownOpen ? (
                    <ChevronUpIcon className="h-3.5 w-3.5 text-black" />
                ) : (
                    <ChevronDownIcon className="h-3.5 w-3.5 text-black" />
                )}
            </div>

            <div className={`z-10 duration-300 ${isDropdownOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 pointer-events-none -translate-y-2'}  left-0 top-8 bg-white divide-y divide-gray-100 rounded-lg shadow w-40 absolute`}>
                <ul className="pt-2 pb-1.5 text-sm text-gray-700 max-h-40 overflow-y-scroll">

                    {languages.map((language) => (
                        <li key={language.shortname} className="flex cursor-pointer items-center text-sm gap-x-2 px-4 py-2 hover:bg-gray-100" onClick={() => handleLanguageSelect(language)} >
                            {language.name === 'Global' ? (
                                <img src={language.icon}
                                    className="w-4 h-4"
                                    alt="Global Icon" />
                            ) : (
                                <img src={`/images/language.svg`} 
                                    className="w-5 h-5"
                                    alt={`${language.name} Flag`} />
                            )}
                            <span>{language.name}</span>
                        </li>
                    ))}

                </ul>
            </div>

        </div>
    )
}

export default LanguageDropdown
