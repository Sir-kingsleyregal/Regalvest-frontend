import React from 'react'
import { lineChartDataTotalSpent, lineChartOptionsTotalSpent } from '@/utils/charts'
import LineChart from '@/components/charts/LineChart'

const PortfolioPerformance = () => {
    return (
        <div className="relative w-full flex flex-col min-w-0 break-words bg-white p-5 shadow-soft-xl rounded-lg bg-clip-border">

            <div className="h-full w-full">
                <LineChart
                    options={lineChartOptionsTotalSpent}
                    series={lineChartDataTotalSpent}
                />
            </div>

        </div>
    )
}

export default PortfolioPerformance