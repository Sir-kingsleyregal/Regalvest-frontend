'use client'

import React, { useEffect, useState } from 'react'
import AreaChart from '@/components/charts/AreaChart'
import usersService from '@/services/usersService'

const PortfolioPerformance = () => {

    const durations = ['monthly', 'weekly', 'daily']
    const [active, setActive] = useState(durations[0]);
    const [loading, setLoading] = useState(false)
    const [chartData, setChartData] = useState({ options: {}, series: [] });

    const getGraph = async (duration) => {
        setLoading(true)
        try {
            const response = await usersService.getGraphData({ period: duration })

            const { labels, datasets } = response;

            const series = datasets.map(dataset => ({
                name: dataset.label,
                data: dataset.data,
                color: dataset.borderColor,
            }));

            // Chart options with dynamic labels
            const options = {
                legend: {
                    show: false,
                },
                theme: {
                    mode: "light",
                },
                chart: {
                    type: "area",
                    toolbar: {
                        show: false,
                    },
                },
                dataLabels: {
                    enabled: false,
                },
                stroke: {
                    curve: "smooth",
                    width: 3,
                    lineCap: "round",
                },
                tooltip: {
                    style: {
                        fontSize: "10px",
                        fontFamily: "Euclid Circular A",
                        backgroundColor: "#000000",
                    },
                    theme: "dark",
                    x: {
                        format: "dd/MM/yy HH:mm",
                    },
                },
                grid: {
                    show: true,
                    borderColor: "#F2F2F2",
                },
                xaxis: {
                    axisBorder: {
                        show: true,
                    },
                    axisTicks: {
                        show: false,
                    },
                    labels: {
                        style: {
                            colors: "#000",
                            fontSize: "10px",
                            fontWeight: "500",
                            fontFamily: "Euclid Circular A",
                        },
                    },
                    type: "text",
                    categories: labels,
                },
                yaxis: {
                    show: false,
                    tickAmount: 4,
                },
            };


            setChartData({ options, series });

        } catch (error) {

        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        getGraph(active);
    }, [active]);

    return (
        <div className="relative w-full flex flex-col min-w-0 break-words bg-white px-3 py-5 shadow-soft-xl rounded-lg bg-clip-border">

            {loading ? (

                <div className="flex justify-center items-center h-40">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500">
                    </div>
                </div>

            ) : (

                <>

                    <div className="flex items-center gap-y-3 flex-wrap justify-between mb-10">

                        <p className="text-base text-black font-medium">Portfolio Performance</p>

                        <div className="flex items-center gap-x-1">
                            {durations.map((duration) => (
                                <button onClick={() => setActive(duration)} className={`btn capitalize px-2 py-1 text-[11px] ${duration === active ? 'border rounded-lg text-black' : 'text-gray-600'} `}>  {duration} </button>
                            ))}
                        </div>

                    </div >

                    <div className="">
                        <AreaChart
                            options={chartData.options}
                            series={chartData.series}
                            height={300}
                        />
                    </div>

                </>

            )}

        </div >
    )
}

export default PortfolioPerformance