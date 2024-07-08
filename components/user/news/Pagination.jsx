import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import React from 'react';

const Pagination = () => {

    const activePage = 1;

    const isPageActive = (page) => {
        return activePage === page;
    };

    return (
        <div className="max-w-screen-xl mx-auto">
            <div className="flex justify-center items-center py-4">

                <div className="gap-0.5">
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

            </div>
        </div>
    );
};

export default Pagination;
