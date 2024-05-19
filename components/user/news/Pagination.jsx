import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import React from 'react';

const Pagination = () => {

    const activePage = 1;

    const isPageActive = (page) => {
        return activePage === page;
    };

    return (
        <div className="max-w-screen-xl mx-auto">
            <div className="flex justify-between items-center py-4">

                <button type='button' className="flex items-center gap-2">
                    <ArrowLeftIcon className="w-4 h-4 relative" />
                    <h2 className="text-blue text-xs font-medium leading-tight">Prev</h2>
                </button>

                <div className="hidden sm:flex gap-0.5">
                    {[1, 2, 3, '...', 8, 9, 10].map((page, index) => (
                        <div
                            key={index}
                            className={`w-8 h-8 ${page === '...' ? 'hidden sm:inline-flex' : 'inline-flex'
                                } ${isPageActive(page) ? 'bg-purple-50' : ''} rounded-lg cursor-pointer justify-center items-center flex`}
                        >
                            <div className={`flex-grow flex-shrink flex-basis-0 self-stretch p-3 rounded-lg justify-center items-center inline-flex`}>
                                <div className={`text-${isPageActive(page) ? 'primary' : 'gray'}-500 text-xs leading-tight`}>
                                    {page}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <button type='button' className="flex items-center gap-2">
                    <h2 className="text-blue text-xs font-medium leading-tight">Next</h2>
                    <ArrowRightIcon className="w-4 h-4 relative" />
                </button>

            </div>
        </div>
    );
};

export default Pagination;
