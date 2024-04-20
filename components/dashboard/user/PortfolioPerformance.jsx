'use client'
import React, { useState } from 'react'
import { lineChartDataTotalSpent, lineChartOptionsTotalSpent } from '@/utils/charts'
import AreaChart from '@/components/charts/AreaChart'

const PortfolioPerformance = () => {

    const durations = ['12 Months', '6 Months', '30 Days', '7 Days']
    const [active, setActive] = useState(durations[0]);

    return (
        <div className="relative w-full flex flex-col min-w-0 break-words bg-white p-5 shadow-soft-xl rounded-lg bg-clip-border">

            <div className="flex items-center gap-y-3 flex-wrap justify-between mb-10">

                <p className="text-base text-black font-medium">Portfolio Performance</p>

                <div className="flex items-center gap-x-1">
                    {durations.map((duration) => (
                        <button onClick={() => setActive(duration)} className={`btn px-2.5 text-[11px] ${duration === active ? 'border border-gray-300 rounded-lg py-1.5 text-black' : 'text-gray-600'} `}>  {duration} </button>
                    ))}
                </div>

            </div>

            <div className="h-full w-full">
                <AreaChart
                    options={lineChartOptionsTotalSpent}
                    series={lineChartDataTotalSpent}
                    height={190}
                />
            </div>

        </div>
    )
}

export default PortfolioPerformance