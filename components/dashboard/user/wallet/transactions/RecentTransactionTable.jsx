import { formatCurrency } from "@/utils/formatCurrency";
import moment from "moment";
import Image from "next/image";
import React, { useEffect, useState } from "react";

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

const getTypeStyles = (status) => {
    let textColor, bgColor;

    switch (status) {
        case "credit":
            textColor = "text-[#027A48]";
            bgColor = "bg-[#ECFDF3]";
            break;
        case "debit":
            textColor = "text-orange";
            bgColor = "bg-[#FEEAEA]";
            break;
    }

    return { textColor, bgColor };
};

const RecentTransactionTable = ({ transactions, selectedStatus, admin }) => {

    const filteredData = selectedStatus === 'all'
        ? transactions
        : transactions.filter((transaction) => transaction.status.toLowerCase() === selectedStatus);

    const [formattedTransactions, setFormattedTransactions] = useState([]);

    useEffect(() => {
        const updatedTransactions = filteredData.map((transaction) => {
            let formattedAmount = '';
            formatCurrency(transaction?.amount, transaction?.currency, (result) => {
                formattedAmount = result;
            });

            return {
                ...transaction,
                formattedAmount,
            };
        });

        setFormattedTransactions(updatedTransactions);
    }, [filteredData]);

    return (
        <div className="">
            <div className="flex flex-col">
                <div className="-m-1.5 overflow-x-auto scrollbar-thin">
                    <div className="p-1.5 min-w-full inline-block align-middle">
                        <table className="min-w-full divide-b divide-gray-200">

                            <thead className="bg-stone-50 rounded-tl-lg rounded-tr-lg border-y text-secondary uppercase font-medium">
                                <tr>

                                    {/* <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap">
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight ">
                                                Transaction ID
                                            </span>
                                        </div>
                                    </th> */}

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

                                    {admin && (
                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap">
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0] ">
                                                    Wallet
                                                </span>
                                            </div>
                                        </th>
                                    )}


                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap">
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight">
                                                transaction Desc
                                            </span>
                                        </div>
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap">
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight">
                                                transaction Type
                                            </span>
                                        </div>
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap"
                                    >
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight ">
                                                Amount
                                            </span>
                                        </div>
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap"
                                    >
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight ">
                                                fee
                                            </span>
                                        </div>
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap"
                                    >
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight ">
                                                TYPE
                                            </span>
                                        </div>
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap">
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-[12px] font-normal tracking-tight ">
                                                Date
                                            </span>
                                        </div>
                                    </th>

                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200 tracking-tight">
                                {formattedTransactions.map((transaction) => (

                                    <tr key={transaction.id}>

                                        {/* <td className="px-6 py-3 whitespace-nowrap">
                                            <span className="block text-xs text-dark/80 ">
                                                {transaction.id}
                                            </span>
                                        </td> */}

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
                                                            <span className="block text-[12px] font-medium text-blue -mt-1.5">
                                                                {transaction?.user.email}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                        )}

                                        {admin && (
                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="pr-2">
                                                    <div className="grow">
                                                        <span className="block capitalize text-xs font-medium text-blue">
                                                            <b>Currency:</b> {transaction?.wallet?.currency}
                                                        </span>
                                                        <span className="block text-[12px] font-medium text-blue -mt-1.5">
                                                            <b>Balance: </b> {transaction?.wallet?.amount}
                                                        </span>
                                                        <span className="block text-[12px] font-medium text-blue -mt-1.5">
                                                            <b>Address: </b> {transaction?.wallet?.deposit_address}
                                                        </span>
                                                    </div>
                                                </div>
                                            </td>
                                        )}

                                        <td className="px-6 py-3 w-96 min-w-[20rem]">
                                            <span className="block text-xs text-black capitalize">
                                                {transaction.type}
                                            </span>
                                        </td>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span
                                                className={`inline-flex items-center justify-center gap-1.5 py-0.5 px-3 tracking-tight rounded-full text-[12px] capitalize text-center ${getTypeStyles(transaction?.transaction_type || 'debit').bgColor
                                                    } ${getTypeStyles(transaction?.transaction_type || 'debit').textColor
                                                    }`}>
                                                {transaction?.transaction_type || 'Debit'}
                                            </span>
                                        </td>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span className="block text-xs text-black uppercase">
                                                {transaction?.formattedAmount}
                                            </span>
                                        </td>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span className="block text-xs text-black ">
                                                {transaction.fee}
                                            </span>
                                        </td>


                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span
                                                className={`inline-flex items-center justify-center gap-1.5 py-0.5 px-3 tracking-tight rounded-full text-[12px] capitalize text-left ${getStatusStyles(transaction.status).bgColor
                                                    } ${getStatusStyles(transaction.status).textColor
                                                    }`}
                                            >
                                                <div className="flex items-center gap-x-1">
                                                    <div className={`h-1 w-1 p-[3px] rounded-full ${getStatusStyles(transaction.status).dotColor}`}></div>
                                                    {transaction.status}
                                                </div>

                                            </span>
                                        </td>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <span className="text-xs text-black">
                                                {moment(transaction.createdAt).format('LLL')}
                                            </span>
                                        </td>

                                    </tr>

                                )
                                )}
                            </tbody>

                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecentTransactionTable;
