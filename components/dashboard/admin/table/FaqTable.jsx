import React, { useState } from "react";
import { EyeIcon, PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
import moment from "moment";
import toast from "react-hot-toast";
import ViewFaq from "../faq/ViewFaq";
import EditFaq from "../faq/EditFaq";
import adminService from "../../../../services/adminService";
import { getErrorMessage } from "../../../../utils/errorUtils";

const FaqTable = ({ datas, fetchData, token }) => {

    // VIEW MODAL
    const [view, setView] = useState(false)
    const [faq, setfaq] = useState(null)

    const hanldeVlewModal = (faq) => {
        setfaq(faq)
        setView(true)
    }

    // EDIT MODAL
    const [edit, setEdit] = useState(false)
    const hanldeEditModal = (faq) => {
        setfaq(faq)
        setEdit(true)
    }

    // DELETE faq
    const deletefaq = async (id) => {

        const confirmDelete = window.confirm('Are you sure you want to delete this FAQ?');

        if (!confirmDelete) return;

        const data = {
            id
        }

        try {

            const response = await adminService.deleteFaq(data, token);
            toast.success(response?.message);
            fetchData()


        } catch (error) {

            const message = getErrorMessage(error)

            toast.error(message, { duration: 4000 });

        }
    }

    return (
        <>

            <div className="mx-auto">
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
                                                    Question
                                                </span>
                                            </div>
                                        </th>

                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap"
                                        >
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                                                    Answer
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
                                    {datas.map((faq, index) => (
                                        <tr key={faq.id}>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="block text-xs font-medium text-blue">
                                                        {index + 1}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="block text-xs font-medium text-blue truncate w-72">
                                                        {faq.question}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="block text-xs font-medium text-blue truncate w-72">
                                                        {faq.answer}
                                                    </span>

                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="text-xs font-medium text-blue">
                                                        {moment(faq.createdAt).format('lll')}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">

                                                <div className="flex items-center gap-x-3">

                                                    <EyeIcon onClick={() => hanldeVlewModal(faq)} className="w-5 h-5 text-blue cursor-pointer" />

                                                    <PencilSquareIcon onClick={() => hanldeEditModal(faq)} className="w-5 h-5 text-blue cursor-pointer" />

                                                    <TrashIcon onClick={() => deletefaq(faq?.id)} className="w-5 h-5 text-blue cursor-pointer" />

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

            <ViewFaq open={view} setOpen={setView} faq={faq} />
            <EditFaq open={edit} setOpen={setEdit} faq={faq} fetchData={fetchData} token={token} />

        </>
    );
};

export default FaqTable;
