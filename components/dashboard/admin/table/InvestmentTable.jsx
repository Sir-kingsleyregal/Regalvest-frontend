import { formatCurrency } from "@/utils/formatCurrency";
import moment from "moment";
import Image from "next/image";
import React from "react";

const InvestmentTable = ({ transactions, admin }) => {

    return (
        <div className="">
            <div className="flex flex-col">
                <div className="-m-1.5 overflow-x-auto scrollbar-thin">
                    <div className="p-1.5 min-w-full inline-block align-middle">
                        <table className="min-w-full divide-b divide-gray-200">

                            <thead className="bg-stone-50 rounded-tl-lg rounded-tr-lg border-y text-secondary uppercase font-medium">
                                <tr>

                                    {admin && (
                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap">
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0] ">
                                                    Customer
                                                </span>
                                            </div>
                                        </th>
                                    )}

                                    <th scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap">
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight ">
                                                Package
                                            </span>
                                        </div>
                                    </th>

                                    <th scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap">
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight ">
                                                Units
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
                                            Maturity Date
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

                                        {admin && (
                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="pr-2">
                                                    <div className="flex items-center gap-x-3">
                                                        <div className="rounded-full bg-[#ECF6FA] flex items-center justify-center p-1">
                                                            <Image
                                                                width={100} height={100}
                                                                className="inline-block max-w-8 max-h-8 rounded-full object-cover"
                                                                src={transaction?.user?.profile_image || ''}
                                                                alt="Image Description"
                                                            />
                                                        </div>
                                                        <div className="grow">
                                                            <span className="block capitalize text-xs font-medium text-blue">
                                                                {transaction?.user.name}
                                                            </span>
                                                            <span className="block capitalize text-[12px] font-medium text-blue -mt-1.5">
                                                                {transaction?.user.email}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                        )}

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span className="block text-xs text-dark/80 capitalize">
                                                {transaction?.package?.name}
                                            </span>
                                        </td>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span className="block text-xs text-black capitalize">
                                                {transaction?.units}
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
                                                {moment(transaction.maturity_date).format('dddd, MMMM Do YYYY')}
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

export default InvestmentTable;
