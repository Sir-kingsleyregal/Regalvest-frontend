import React, { useState } from "react";
import { ArrowUturnLeftIcon, CheckIcon, XMarkIcon } from "@heroicons/react/24/solid";
import { EyeIcon, PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
import moment from "moment";
import Image from "next/image";
import Link from "next/link";

const getStatusStyles = (status) => {
    let textColor, bgColor;

    switch (status) {
        case true:
            textColor = "text-[#05CD99]";
            bgColor = "bg-[#EAF7EE]";
            break;
        // case "suspend":
        //     textColor = "text-[#344054]";
        //     bgColor = "bg-[#F2F4F7]";
        //     break;
        case false:
            textColor = "text-orange";
            bgColor = "bg-[#FEEAEA]";
            break;
    }

    return { textColor, bgColor };
};

const UsersTable = ({ users }) => {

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
                                                    Customer name
                                                </span>
                                            </div>
                                        </th>

                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap"
                                        >
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0] ">
                                                    Email address
                                                </span>
                                            </div>
                                        </th>

                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap"
                                        >
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0] ">
                                                    Mobile number
                                                </span>
                                            </div>
                                        </th>

                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap"
                                        >
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0] ">
                                                    Status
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

                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap"
                                        >
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0] ">
                                                    Action
                                                </span>
                                            </div>
                                        </th>

                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-200">
                                    {users.map((user) => (
                                        <tr key={user.id}>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="pr-2">
                                                    <div className="flex items-center gap-x-3">
                                                        <div className="rounded-full bg-[#ECF6FA] flex items-center justify-center p-1">
                                                            <Image
                                                                width={100} height={100}
                                                                className="inline-block size-8 rounded-full object-cover"
                                                                src={user?.profile_image || ''}
                                                                alt="Image Description"
                                                            />
                                                        </div>
                                                        <div className="grow">
                                                            <span className="block capitalize text-xs font-medium text-blue">
                                                                {user.name}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="block text-xs font-medium text-blue ">
                                                        {user.email}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="block text-xs font-medium text-blue ">
                                                        {user.phone}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span
                                                        className={`inline-flex items-center justify-center gap-1.5 py-0.5 px-3 rounded-md text-[12px] capitalize font-medium text-center ${getStatusStyles(user.kyc?.approved).bgColor
                                                            } ${getStatusStyles(user.kyc?.approved).textColor
                                                            }`}>
                                                        <div className="flex items-center gap-x-1">
                                                            {user.kyc?.approved == false && <XMarkIcon className="w-3 h-3" />}
                                                            {user.kyc?.approved == true && <CheckIcon className="w-3 h-3" />}
                                                            {user.kyc
                                                                ? (user.kyc.approved ? 'Approved KYC' : 'Not Approved')
                                                                : 'NO KYC YET'}
                                                        </div>
                                                    </span>
                                                </div>
                                            </td>

                                            {/* <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <div className="flex items-center gap-x-3">
                                                        <span className="block text-xs font-medium text-blue ">
                                                            {user?.address}
                                                        </span>
                                                    </div>
                                                </div>
                                            </td> */}

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="text-xs font-medium text-blue">
                                                        {moment(user.createdAt).format('lll')}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">

                                                <div className="flex items-center gap-x-3">

                                                    <Link href={`user/${user?.id}`}>
                                                        <EyeIcon  className="w-5 h-5 text-blue cursor-pointer" />
                                                    </Link>

                                                    {/* <PencilSquareIcon onClick={() => hanldeEditModal(user)} className="w-5 h-5 text-blue cursor-pointer" />

                                                    <TrashIcon onClick={() => handleDeleteUser(user?.id)} className="w-5 h-5 text-blue cursor-pointer" /> */}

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

export default UsersTable;
