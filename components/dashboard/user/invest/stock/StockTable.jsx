import { EachElement } from '@/utils/Each';
import Image from 'next/image';
import React from 'react'

const StockTable = ({ data }) => {

    const getStatusStyles = (status) => {
        let textColor;

        switch (status) {
            case "Available":
                textColor = "text-success";
                break;
            case "Mkt-Closed":
                textColor = "text-orange";
                break;
        }

        return { textColor };
    };

    return (
        <div className="">
            <div className="flex flex-col">
                <div className="-m-1.5 overflow-x-auto scrollbar-thin">
                    <div className="p-1.5 min-w-full inline-block align-middle">
                        <table className="min-w-full divide-b divide-gray-200">

                            <thead className="bg-stone-50 rounded-tl-lg rounded-tr-lg border-y text-secondary uppercase font-medium">
                                <tr>

                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap"
                                    >
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight ">
                                                Assets
                                            </span>
                                        </div>
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap"
                                    >
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight">
                                                Status
                                            </span>
                                        </div>
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap"
                                    >
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight ">
                                                Stock Price
                                            </span>
                                        </div>
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap"
                                    >
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight ">
                                                Chart
                                            </span>
                                        </div>
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap"
                                    >
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight ">
                                                Percentage Change
                                            </span>
                                        </div>
                                    </th>

                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200 tracking-tight">

                                <EachElement of={data} render={(item, index) => (

                                    <tr>

                                        <td className="flex items-center gap-x-3 px-6 py-3 whitespace-nowrap">
                                            <Image src={item.logo} height={35} width={35} className='object-cover' />
                                            <span className="block text-xs text-dark/80 ">
                                                {item.asset}
                                            </span>
                                        </td>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span className={`block text-xs text-black ${getStatusStyles(item.status).textColor}`}>
                                                {item.status}
                                            </span>
                                        </td>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span className="block text-xs text-black ">
                                                {item.price}
                                            </span>
                                        </td>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span className="text-xs text-dark">
                                                Chart Graph
                                            </span>
                                        </td>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span className="text-xs text-success">
                                                {item.percentage}
                                            </span>
                                        </td>

                                    </tr>

                                )} />

                            </tbody>

                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default StockTable