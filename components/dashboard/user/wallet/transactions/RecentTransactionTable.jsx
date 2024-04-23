import React from "react";
import transactions from '@/jsons/transactions'

const getStatusStyles = (status) => {
    let textColor, bgColor, dotColor;

    switch (status) {
        case "successful":
            textColor = "text-[#027A48]";
            bgColor = "bg-[#ECFDF3]";
            dotColor = "bg-[#027A48]";
            break;
        case "pending":
            textColor = "text-[#344054]";
            bgColor = "bg-[#F2F4F7]";
            dotColor = "bg-[#344054]";
            break;
        case "failed":
            textColor = "text-orange";
            bgColor = "bg-[#FEEAEA]";
            dotColor = "bg-orange";
            break;
    }

    return { textColor, bgColor, dotColor };
};

const RecentTransactionTable = ({ selectedStatus }) => {

    const filteredData = selectedStatus === 'view all'
        ? transactions
        : transactions.filter((transaction) => transaction.status.toLowerCase() === selectedStatus);

    return (
        <div className="mx-auto">
            <div className="flex flex-col">
                <div className="-m-1.5 overflow-x-auto scrollbar-thin">
                    <div className="p-1.5 min-w-full inline-block align-middle">
                        <table className="min-w-full divide-y divide-gray-200">

                            <thead className="bg-stone-50 rounded-tl-lg rounded-tr-lg border-y text-secondary uppercase font-medium">
                                <tr>

                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap"
                                    >
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight ">
                                                Transaction ID
                                            </span>
                                        </div>
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap"
                                    >
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight">
                                                transaction method
                                            </span>
                                        </div>
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap"
                                    >
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight ">
                                                Price
                                            </span>
                                        </div>
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap"
                                    >
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight ">
                                                Customer
                                            </span>
                                        </div>
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap"
                                    >
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight ">
                                                Date
                                            </span>
                                        </div>
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap"
                                    >
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight ">
                                                Status
                                            </span>
                                        </div>
                                    </th>

                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200 tracking-tight">
                                {filteredData.map((transaction) => (
                                    <tr key={transaction.id}>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span className="block text-xs text-dark/80 ">
                                                {transaction.id}
                                            </span>
                                        </td>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span className="block text-xs text-black ">
                                                {transaction.payment_method}
                                            </span>
                                        </td>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span className="block text-xs text-black ">
                                                {transaction.customer}
                                            </span>
                                        </td>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span className="text-xs text-black">
                                                {transaction.price}
                                            </span>
                                        </td>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span className="text-xs text-black">
                                                {transaction.date}
                                            </span>
                                        </td>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span
                                                className={`inline-flex items-center justify-center gap-1.5 py-0.5 px-3 tracking-tight rounded-full text-[12px] capitalize text-center ${getStatusStyles(transaction.status).bgColor
                                                    } ${getStatusStyles(transaction.status).textColor
                                                    }`}
                                            >

                                                <div className="flex items-center gap-x-1">
                                                    <div className={`h-1 w-1 p-[3px] rounded-full ${getStatusStyles(transaction.status).dotColor}`}></div>
                                                    {transaction.status}
                                                </div>

                                            </span>
                                        </td>


                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecentTransactionTable;
