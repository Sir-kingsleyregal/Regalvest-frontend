'use client'
import React, { useState } from 'react'
import SearchIcon from "@/components/icons/SearchIcon";

const BreadCrumb = ({ title, desc, search, onSearchChange }) => {

  const [searchValue, setSearchValue] = useState('');

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    if (onSearchChange) {
      onSearchChange(value);
    }
  };

  return (
    <div className="bg-grayColor py-10 md:py-16">
      <div className="w-[80%] sm:max-w-2xl mx-auto text-center space-y-5">
        <h3 className="text-xl sm:text-2xl font-bold text-black lg:text-5xl tracking-tight">{title}</h3>
        {search ? (
          <div className="sm:w-[90%] mx-auto relative">
            <div className="absolute inset-y-0 left-0 flex items-center pointer-events-none pl-4">
              <SearchIcon width={16} height={16} color="#000" />
            </div>
            <input
              style={{ marginTop: '30px' }}
              type="search"
              className="form-control pl-10 rounded-lg"
              placeholder="Have anything in mind?"
              value={searchValue}
              onChange={handleSearchChange}
            />
          </div>
        ) : (
          <p className="text-xs leading-5 sm:text-sm sm:leading-6 text-dark">{desc}</p>
        )}
      </div>
    </div>
  )
}

export default BreadCrumb
