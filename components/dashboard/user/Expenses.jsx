'use client'

import React from 'react';
import DonutChat from '@/components/charts/DonutChat'
import { useSelector } from 'react-redux';

const Expenses = () => {

    const { percentage } = useSelector((state) => state.chart);
    const { savings, investments, deposits, withdrawals } = percentage || {};



    const dynamicDonutChartData = [
        parseFloat(investments) || 0,
        parseFloat(deposits) || 0,
        parseFloat(withdrawals) || 0,
        parseFloat(savings) || 0,
    ];

    const isAllZero = dynamicDonutChartData.every(value => value === 0);

    const donutChartOptions = {
        labels: ["Investment", "Deposit", "Withdrawal", "Savings"],
        // colors: ["#8E48EF", "#FF8A00", "#42BD53", "#010080"],
        chart: {
            width: "20px",
            type: "donut",
        },
        plotOptions: {
            pie: {
                donut: {
                    labels: {
                        show: true,
                    },
                },
            },
        },
        legend: {
            show: false,
        },
        dataLabels: {
            enabled: false,
        },
        fill: {
            colors: ["#8E48EF", "#010080", "#FF8A00", "#42BD53"],
        },
        tooltip: {
            enabled: true,
            theme: "dark",
            style: {
                fontSize: "12px",
                fontFamily: 'Euclid Circular A',
                backgroundColor: "#000000",
            },
        },
        noData: {
            text: "No data available", // Text to display when no data is present
            align: "center",
            verticalAlign: "middle",
            style: {
                color: "#000",
                fontSize: "14px",
                fontFamily: 'Euclid Circular A',
            },
        },
        responsive: [
            {
                breakpoint: undefined,
                options: {
                    chart: {
                        height: 250,
                    },
                },
            },
        ],
    };
    
   
    const data = [
        {
            color: '#8E48EF',
            name: 'Investment',
            percentage: investments ? `${investments}%` : '0%',
        },
        {
            color: '#FF8A00',
            name: 'Withdrawal',
            percentage: withdrawals ? `${withdrawals}%` : '0%',
        },
        {
            color: '#42BD53',
            name: 'Savings',
            percentage: savings ? `${savings}%` : '0%',
        },
        {
            color: '#006AFF',
            name: 'Deposit',
            percentage: deposits ? `${deposits}%` : '0%',
        },
    ];

    return (
        <div className="relative w-full flex flex-col min-w-0 break-words bg-white p-5 shadow-soft-xl rounded-lg bg-clip-border">
            <p className="text-base text-black font-medium mb-6">All Expenses</p>

            <DonutChat options={donutChartOptions} series={isAllZero ? [] : dynamicDonutChartData}/>
        

            <div className="space-y-5 mt-5">
                {data.map((item, index) => (
                    <div key={index} className="flex items-center whitespace-nowrap justify-between">
                        <div className="flex items-center gap-x-1.5">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                            <p className="text-xs tracking-tight text-black font-medium">{item.name}</p>
                        </div>
                        <h2 className="text-black text-sm euclid font-semibold">{item.percentage}</h2>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default Expenses;
