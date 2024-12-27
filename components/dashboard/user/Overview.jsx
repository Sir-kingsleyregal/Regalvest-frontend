'use client'

import ArrowIcon from '@/components/icons/ArrowIcon'
import React from 'react'
import { useSelector } from 'react-redux';

const Overview = ({ admin }) => {

    const { overview } = useSelector((state) => state.chart);
    const { transactions, savings, investments, users, wallets } = overview || {};


    return (
        <div className="relative w-full flex flex-col min-w-0 break-words py-5 bg-white shadow-soft-xl rounded-lg bg-clip-border">

            <div className="px-5 border-b pb-3">

                <p className="text-base text-black font-medium">Overview</p>
                <p className="text-dark/70 text-xs">Monitor how your investement are working</p>

            </div>

            <div className="pt-5 pb-1 px-5 text-xs">

                <div className="grid sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">

                    <div className="space-y-1.5 sm:space-y-3 relative flex flex-col w-full p-5 bg-primary text-white rounded-lg bg-clip-border py-6">

                        <p className=" text-sm uppercase tracking-tight">Total Savings</p>

                        <div className="flex items-center gap-x-0.5">
                            <ArrowIcon color='#47D16C' />
                            <h2 className='text-2xl sm:text-3xl font-semibold euclid'> {savings || 0} </h2>
                        </div>

                        <img src="/images/dashboard/overview_asset.png" className='absolute right-0 bottom-0' alt="" />

                    </div>

                    <div className="space-y-1.5 sm:space-y-3 relative flex flex-col w-full p-5 bg-blue text-white rounded-lg bg-clip-border py-6">

                        <p className=" text-sm uppercase tracking-tight">Total Investments</p>

                        <div className="flex items-center gap-x-0.5">
                            <ArrowIcon color='#47D16C' />
                            <h2 className='text-2xl sm:text-3xl font-semibold euclid'> {investments || 0} </h2>
                        </div>

                        <img src="/images/dashboard/overview_asset.png" className='absolute right-0 bottom-0' alt="" />

                    </div>

                    {admin && (
                        <>

                            {/* <div className="space-y-1.5 sm:space-y-3 relative flex flex-col w-full p-5 bg-primary text-white rounded-lg bg-clip-border py-6">

                                <p className=" text-sm uppercase tracking-tight">Total Users</p>

                                <div className="flex items-center gap-x-0.5">
                                    <ArrowIcon color='#47D16C' />
                                    <h2 className='text-2xl sm:text-3xl font-semibold euclid'> {users || 0} </h2>
                                </div>

                                <img src="/images/dashboard/overview_asset.png" className='absolute right-0 bottom-0' alt="" />

                            </div> */}

                            <div className="space-y-1.5 sm:space-y-3 relative flex flex-col w-full p-5 bg-blue text-white rounded-lg bg-clip-border py-6">

                                <p className=" text-sm uppercase tracking-tight">Total Transactions</p>

                                <div className="flex items-center gap-x-0.5">
                                    <ArrowIcon color='#47D16C' />
                                    <h2 className='text-2xl sm:text-3xl font-semibold euclid'> {transactions || 0} </h2>
                                </div>

                                <img src="/images/dashboard/overview_asset.png" className='absolute right-0 bottom-0' alt="" />

                            </div>

                        </>
                    )}

                </div>

            </div>

        </div>
    )
}

export default Overview