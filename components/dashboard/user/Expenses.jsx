import React from 'react';
import DonutChat from '@/components/charts/DonutChat'
import { donutChartData, donutChartOptions } from '@/utils/charts'

const Expenses = () => {

    const data = [
        {
            color: '#8E48EF',
            name: 'Investment',
            percentage: '25%'
        },
        {
            color: '#FF6666',
            name: 'Withdrawal',
            percentage: '25%'
        },
        {
            color: '#42BD53',
            name: 'Savings',
            percentage: '35%'
        },
        {
            color: '#006AFF',
            name: 'Deposit',
            percentage: '15%'
        },
    ];

    return (
        <div className="relative w-full flex flex-col min-w-0 break-words bg-white p-5 shadow-soft-xl rounded-lg bg-clip-border">
            <p className="text-base text-black font-medium mb-6">All Expenses</p>

            <DonutChat options={donutChartOptions} series={donutChartData} />

            <div className="space-y-5 mt-5">
                {data.map((item, index) => (
                    <div key={index} className="flex items-center whitespace-nowrap justify-between">
                        <div className="flex items-center gap-x-1.5">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                            <p className="text-xs sm:text-sm tracking-tight text-black font-medium">{item.name}</p>
                        </div>
                        <h2 className="text-black text-sm sm:text-base euclid font-semibold">{item.percentage}</h2>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default Expenses;
