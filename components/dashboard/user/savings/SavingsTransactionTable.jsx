import { formatCurrency } from "@/utils/formatCurrency";
import moment from "moment";
import React from "react";

const SavingsTransactionTable = ({ transactions }) => {

    return (
        <div className="">
            <div className="flex flex-col">
                <div className="-m-1.5 overflow-x-auto scrollbar-thin">
                    <div className="p-1.5 min-w-full inline-block align-middle">
                        <table className="min-w-full divide-b divide-gray-200">

                            <thead className="bg-stone-50 rounded-tl-lg rounded-tr-lg border-y text-secondary uppercase font-medium">
                                <tr>

                                    <th scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap">
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight ">
                                                Package
                                            </span>
                                        </div>
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap">
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight">
                                                Fund Source
                                            </span>
                                        </div>
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap">
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight ">
                                                Amount
                                            </span>
                                        </div>
                                    </th>

                                    <th scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap">
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight ">
                                                Savings End Date
                                            </span>
                                        </div>
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap">
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight ">
                                                Created Date
                                            </span>
                                        </div>
                                    </th>

                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200 tracking-tight">
                                {transactions?.map((transaction) => (
                                    <tr key={transaction.id}>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span className="block text-xs text-dark/80 capitalize">
                                                {transaction?.package?.name}
                                            </span>
                                        </td>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span className="block text-xs text-black capitalize">
                                                {transaction?.wallet?.currency}
                                            </span>
                                        </td>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span className="block text-xs text-black euclid">
                                                {formatCurrency(transaction?.amount || 0, transaction?.currency)}
                                            </span>
                                        </td>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span className="text-xs text-black">
                                                {moment(transaction.savings_end_date).format('dddd, MMMM Do YYYY')}
                                            </span>
                                        </td>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span className="text-xs text-black">
                                                {moment(transaction.createdAt).format('llll')}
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

export default SavingsTransactionTable;
