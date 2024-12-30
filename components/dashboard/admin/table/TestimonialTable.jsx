import React, { useState } from "react";
import { EyeIcon, PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
import moment from "moment";
import toast from "react-hot-toast";

import { getErrorMessage } from "@/utils/errorUtils";
import adminService from "@/services/adminService";
import ViewTestimonial from "../testimonial/ViewTestimonial";
import Image from "next/image";
import EditTestimonial from "../testimonial/EditTestimonial";

const TestimonialTable = ({ datas, fetchData }) => {

    // VIEW MODAL
    const [view, setView] = useState(false)
    const [testimonial, settestimonial] = useState(null)

    const hanldeVlewModal = (testimonial) => {
        settestimonial(testimonial)
        setView(true)
    }

    // EDIT MODAL
    const [edit, setEdit] = useState(false)
    const hanldeEditModal = (testimonial) => {
        settestimonial(testimonial)
        setEdit(true)
    }

    // DELETE testimonial
    const deletetestimonialList = async (id) => {

        const confirmDelete = window.confirm('Are you sure you want to delete this Testimonial?');

        if (!confirmDelete) return;

        const data = {
            id
        }

        try {

            const response = await adminService.deleteTestimonial(data);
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
                                                    Title
                                                </span>
                                            </div>
                                        </th>

                                        <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap"
                                        >
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                                                    Rating
                                                </span>
                                            </div>
                                        </th>

                                        {/* <th
                                            scope="col"
                                            className="px-6 py-3 text-left whitespace-nowrap"
                                        >
                                            <div className="flex items-center gap-x-2">
                                                <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                                                    Message
                                                </span>
                                            </div>
                                        </th> */}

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
                                    {datas.map((testimonial, index) => (
                                        <tr key={testimonial.id}>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="block text-xs font-medium text-blue">
                                                        {index + 1}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="pr-2">
                                                    <div className="flex items-center gap-x-3">
                                                        <div className="rounded-full bg-[#ECF6FA] flex items-center justify-center p-1">
                                                            <Image
                                                                width={500} height={500}
                                                                className="inline-block max-w-8 max-h-8 rounded-full object-cover"
                                                                src={testimonial?.profile_url || ''}
                                                                alt="Image Description"
                                                            />
                                                        </div>
                                                        <div className="grow">
                                                            <span className="block capitalize text-xs font-medium text-blue">
                                                                {testimonial?.name}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="block text-xs font-medium text-blue truncate ">
                                                        {testimonial.title}
                                                    </span>

                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="block text-xs font-medium text-blue truncate ">
                                                        {testimonial.rating}
                                                    </span>

                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">
                                                <div className="">
                                                    <span className="text-xs font-medium text-blue">
                                                        {moment(testimonial.createdAt).format('lll')}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-3 whitespace-nowrap">

                                                <div className="flex items-center gap-x-3">

                                                    <EyeIcon onClick={() => hanldeVlewModal(testimonial)} className="w-5 h-5 text-blue cursor-pointer" />

                                                    <PencilSquareIcon onClick={() => hanldeEditModal(testimonial

                                                    )} className="w-5 h-5 text-blue cursor-pointer" />

                                                    <TrashIcon onClick={() => deletetestimonialList(testimonial?.id)} className="w-5 h-5 text-blue cursor-pointer" />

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

            <ViewTestimonial open={view} setOpen={setView} testimonial={testimonial} />
            <EditTestimonial open={edit} setOpen={setEdit} testimonialData={testimonial} fetchData={fetchData} />

        </>
    );
};

export default TestimonialTable;
