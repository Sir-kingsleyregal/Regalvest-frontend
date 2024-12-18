import React, { useState } from "react";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
import moment from "moment";
import toast from "react-hot-toast";
import adminService from "@/services/adminService";
import { getErrorMessage } from "@/utils/errorUtils";
import EditPlan from "../plans/EditPlan";

const datasTable = ({ datas, fetchData, token }) => {

    const [plan, setPlan] = useState(null)

    // EDIT MODAL
    const [edit, setEdit] = useState(false)
    const hanldeEditModal = (plan) => {
        setPlan(plan)
        setEdit(true)
    }

    // DELETE Plan
    const deletePlan = async (id) => {

        const confirmDelete = window.confirm('Are you sure you want to delete this plan?');

        if (!confirmDelete) return;

        const data = {
            id
        }

        try {

            const response = await adminService.deletePlan(data);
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
                                                    Name
                                                </span>
                                            </div>
                                        </th>

                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap"
                                        >
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs  font-normal tracking-wide text-[#A3AED0]">
                                                    Currency
                                                </span>
                                            </div>
                                        </th>

                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap">
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                                                    ROI
                                                </span>
                                            </div>
                                        </th>

                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap"
                                        >
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                                                    Duration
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
                                    {datas.map((plan, index) => (
                                        <tr key={plan.id}>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="block text-xs font-medium text-blue">
                                                        {index + 1}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="block text-xs capitalize font-medium text-blue truncate w-72">
                                                        {plan.name}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="block text-xs uppercase font-medium text-blue truncate w-72">
                                                        {plan.currency}
                                                    </span>

                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="block text-xs uppercase font-medium text-blue truncate w-72">
                                                        {plan.roi}
                                                    </span>

                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="block text-xs uppercase font-medium text-blue truncate w-72">
                                                        {plan.duration}
                                                    </span>

                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="text-xs font-medium text-blue">
                                                        {moment(plan.createdAt).format('lll')}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">

                                                <div className="flex items-center gap-x-3">

                                                    <PencilSquareIcon onClick={() => hanldeEditModal(plan)} className="w-5 h-5 text-blue cursor-pointer" />

                                                    <TrashIcon onClick={() => deletePlan(plan?.id)} className="w-5 h-5 text-blue cursor-pointer" />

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

            <EditPlan open={edit} setOpen={setEdit} plan={plan} fetchData={fetchData} />

        </>
    );
};

export default datasTable;
