import React from "react";
import moment from "moment";
import Image from "next/image";

const WalletTable = ({ wallets }) => {

    return (
        <>

            <div className="mx-auto">
                <div className="flex flex-col">
                    <div className="-m-1.5 overflow-x-auto scrollbar-thin">
                        <div className="p-1.5 min-w-full inline-block align-middle">
                            <table className="min-w-full divide-y divide-gray-200">

                                <thead className="bg-stone-50 rounded-tl-lg rounded-tr">
                                    <tr>

                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap">
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0] ">
                                                    Customer
                                                </span>
                                            </div>
                                        </th>

                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap"
                                        >
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0] ">
                                                    Currency
                                                </span>
                                            </div>
                                        </th>

                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap"
                                        >
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0] ">
                                                    Wallet Balance
                                                </span>
                                            </div>
                                        </th>

                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap">
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0] ">
                                                    Deposit Dddress
                                                </span>
                                            </div>
                                        </th>

                                        {/* <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap"
                                        >
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0] ">
                                                    Location
                                                </span>
                                            </div>
                                        </th> */}

                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap"
                                        >
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0] ">
                                                    Date Added
                                                </span>
                                            </div>
                                        </th>

                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-200">
                                    {wallets.map((wallet) => (
                                        <tr key={wallet.id}>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="pr-2">
                                                    <div className="flex items-center gap-x-3">
                                                        <div className="rounded-full bg-[#ECF6FA] flex items-center justify-center p-1">
                                                            <Image
                                                                width={100} height={100}
                                                                className="inline-block size-8 rounded-full object-cover"
                                                                src={wallet?.user?.profile_image || ''}
                                                                alt="Image Description"
                                                            />
                                                        </div>
                                                        <div className="grow">
                                                            <span className="block capitalize text-xs font-medium text-blue">
                                                                {wallet?.user.name}
                                                            </span>
                                                            <span className="block capitalize text-[12px] font-medium text-blue -mt-1.5">
                                                                {wallet?.user.email}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="block text-xs font-medium text-blue uppercase">
                                                        {wallet.currency}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="block text-xs font-medium text-blue ">
                                                        {wallet.amount}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <div className="flex items-center gap-x-3">
                                                        <span className="block text-xs font-medium text-blue ">
                                                            {wallet?.deposit_address}
                                                        </span>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="text-xs font-medium text-blue">
                                                        {moment(wallet.createdAt).format('lll')}
                                                    </span>
                                                </div>
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>

                            </table>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
};

export default WalletTable;
