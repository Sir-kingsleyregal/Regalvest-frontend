import React, { useState } from "react";
import { EyeIcon, TrashIcon } from "@heroicons/react/24/outline";
import moment from "moment";
import toast from "react-hot-toast";
import ViewFaq from "../faq/ViewFaq";

import { getErrorMessage } from "@/utils/errorUtils";
import adminService from "@/services/adminService";
import ViewContact from "../ViewContact";

const ContactTable = ({ datas, fetchData, token }) => {

    // VIEW MODAL
    const [view, setView] = useState(false)
    const [contact, setcontact] = useState(null)

    const hanldeVlewModal = (contact) => {
        setcontact(contact)
        setView(true)
    }

    // DELETE contact
    const deleteContactList = async (id) => {

        const confirmDelete = window.confirm('Are you sure you want to delete this Contact?');

        if (!confirmDelete) return;

        const data = {
            id
        }

        try {

            const response = await adminService.deleteContact(data, token);
            toast.success(response?.message);
            fetchData()


        } catch (error) {

            const message = getErrorMessage(error)

            toast.error(message, { duration: 4000 });

        }
    }

    return (
        <>

            <div className="">
                <div className="flex flex-col">
                    <div className="-m-1.5 overflow-x-auto scrollbar-thin">
                        <div className="p-1.5 min-w-full inline-block align-middle">
                            <table className="min-w-full divide-y divide-gray-200">

                                <thead className="bg-stone-50 rounded-tl-lg rounded-tr-lg">
                                    <tr>

                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap"
                                        >
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                                                    S/N
                                                </span>
                                            </div>
                                        </th>

                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap"
                                        >
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                                                    Name
                                                </span>
                                            </div>
                                        </th>

                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap"
                                        >
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                                                    Email
                                                </span>
                                            </div>
                                        </th>

                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap"
                                        >
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                                                    Phone
                                                </span>
                                            </div>
                                        </th>

                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap"
                                        >
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                                                    Date Added
                                                </span>
                                            </div>
                                        </th>

                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap"
                                        >
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                                                    Action
                                                </span>
                                            </div>
                                        </th>

                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-200">
                                    {datas.map((contact, index) => (
                                        <tr key={contact.id}>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="block text-xs font-medium text-blue">
                                                        {index + 1}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="block text-xs font-medium text-blue truncate w-72 capitalize">
                                                        {contact.name}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="block text-xs font-medium text-blue truncate w-72">
                                                        {contact.email}
                                                    </span>

                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="block text-xs font-medium text-blue truncate w-72">
                                                        {contact.phone}
                                                    </span>

                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="text-xs font-medium text-blue">
                                                        {moment(contact.createdAt).format('lll')}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">

                                                <div className="flex items-center gap-x-3">

                                                    <EyeIcon onClick={() => hanldeVlewModal(contact)} className="w-5 h-5 text-blue cursor-pointer" />

                                                    <TrashIcon onClick={() => deleteContactList(contact?.id)} className="w-5 h-5 text-blue cursor-pointer" />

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

            <ViewContact open={view} setOpen={setView} contact={contact} />

        </>
    );
};

export default ContactTable;
