'use client'
import React, { useEffect, useState } from 'react';
import SearchIcon from '../icons/SearchIcon';
import FilterIcon from '../icons/FilterIcon';

const DashboardFilter = ({ statuses, onFilterChange, active, setFilterOpen }) => {

    const [activeTab, setActiveTab] = useState(active);
    const [searchQuery, setSearchQuery] = useState('');


    const handleTabClick = (status) => {
        setActiveTab(status);
        onFilterChange({ status });
    };


    const handleSearchChange = (event) => {
        const query = event.target.value;
        setSearchQuery(query);
    };

    useEffect(() => {
        const typingTimeout = setTimeout(() => {
            onFilterChange({ searchQuery: searchQuery });
        }, 500);

        // Clear the timeout on each input change
        return () => clearTimeout(typingTimeout);
    }, [searchQuery]);

    // const handleFilterButtonClick = () => {
    //     setFilterOpen(true)
    // };

    return (
        <div className="flex items-center justify-between flex-wrap gap-y-3">

            <div className="bg-white border border-[#D0D5DD] max-w-max p-1.5 rounded-lg">
                <div className="flex flex-wrap space-x-2 text-xs">
                    {statuses.map((status) => (
                        <div
                            key={status}
                            className={`cursor-pointer ${activeTab === status
                                ? 'bg-[#E0E5F2] text-dark rounded-lg px-3 transition-all duration-300'
                                : 'bg-white text-dark/80'
                                } p-1 transition-all duration-300 font-medium`}
                            onClick={() => handleTabClick(status)}
                        >
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex items-center flex-wrap gap-x-4 gap-y-3">

                <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pointer-events-none z-20 pl-4">
                        <SearchIcon height={16} width={16} />
                    </div>
                    <input type="search" className="py-2 px-4 pl-10 text-dark/80 block bg-white rounded-lg text-xs shadow-sm border-gray-200" placeholder="Search" value={searchQuery}
                        onChange={handleSearchChange} />
                </div>

                <button type='submit' className="border border-gray-200 px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg flex items-center gap-x-1.5 shaodw-sm border-lg text-xs">
                    <FilterIcon height={17} width={17} color='#344054' />
                    Filters
                </button>

            </div>

        </div>
    );
};

export default DashboardFilter;
