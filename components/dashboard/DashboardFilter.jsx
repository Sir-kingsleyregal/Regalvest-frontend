'use client'
import React, { useEffect, useState } from 'react';
import SearchIcon from '../icons/SearchIcon';

const DashboardFilter = ({ statuses, onFilterChange, active, showStatusFilter, placeholder, showSearch = true }) => {

    const [activeTab, setActiveTab] = useState(active);
    const [searchQuery, setSearchQuery] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const handleTabClick = (status) => {
        setActiveTab(status);
        onFilterChange({ status, searchQuery, startDate, endDate });
    };

    const handleSearchChange = (event) => {
        const query = event.target.value;
        setSearchQuery(query);
    };

    const handleStartDateChange = (event) => {
        setStartDate(event.target.value);
    };

    const handleEndDateChange = (event) => {
        setEndDate(event.target.value);
    };

    useEffect(() => {
        const typingTimeout = setTimeout(() => {
            onFilterChange({ searchQuery, startDate, endDate });
        }, 500);

        return () => clearTimeout(typingTimeout);
    }, [searchQuery, startDate, endDate]);

    return (
        <div className="flex items-center justify-between flex-wrap gap-y-3">
            {showStatusFilter && (
                <div className="bg-white border border-[#D0D5DD] max-w-max p-1.5 rounded-lg">
                    <div className="flex flex-wrap space-x-2 text-xs">
                        {statuses.map((status) => (
                            <div
                                key={status}
                                className={`cursor-pointer ${activeTab === status
                                    ? 'bg-[#E0E5F2] text-dark rounded-lg px-3 transition-all duration-300'
                                    : 'bg-white text-dark/80'
                                    } p-1 transition-all duration-300 font-medium`}
                                onClick={() => handleTabClick(status)}>
                                {status.charAt(0).toUpperCase() + status.slice(1)}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="flex items-end flex-wrap gap-x-4 gap-y-3">

                {showSearch && (
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pointer-events-none z-20 pl-4">
                            <SearchIcon height={16} width={16} />
                        </div>

                        <input
                            type="search"
                            className="py-2 px-4 pl-10 text-dark/80 block bg-white rounded-lg text-xs shadow-sm border-gray-200 w-full"
                            placeholder={placeholder || 'Search'}
                            value={searchQuery}
                            onChange={handleSearchChange}
                        />
                    </div>
                )}

                <div className="flex items-center gap-x-3">
                    <div>
                        <label htmlFor="start-date" className="form-label">
                            Start Date
                        </label>
                        <input
                            type="date"
                            id="start-date"
                            className="form-control -mt-2"
                            value={startDate}
                            onChange={handleStartDateChange}
                        />
                    </div>

                    <div>
                        <label htmlFor="end-date" className="form-label">
                            End Date
                        </label>
                        <input
                            type="date"
                            id="end-date"
                            className="form-control -mt-2"
                            value={endDate}
                            onChange={handleEndDateChange}
                        />
                    </div>
                </div>

            </div>

        </div>
    );
};

export default DashboardFilter;
