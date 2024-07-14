'use client'
import React, { useState } from 'react'
import SearchIcon from "@/components/icons/SearchIcon";
import Link from 'next/link';

const BreadCrumb = ({ title, items, desc, search, onSearchChange }) => {

  const [searchValue, setSearchValue] = useState('');

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    if (onSearchChange) {
      onSearchChange(value);
    }
  };

  return (
    <div className="pb-10 pt-8">
      <div className="w-[90%] sm:max-w-2xl mx-auto text-center space-y-4">

        <nav aria-label="breadcrumb" className="m-auto text-center">
          <ol className="flex justify-center items-center text-xs font-semibold">
            {items?.map((item, index) => (
              <li key={index} className="flex items-center">
                <Link href={item.href}>
                  <span className="text-primary">{item.label}</span>
                </Link>
                {index < items.length - 1 && (
                  <span className="mx-3 text-primary">•</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <h3 className="text-2xl md:text-3xl font-bold text-black lg:text-4xl tracking-tight">{title}</h3>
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
