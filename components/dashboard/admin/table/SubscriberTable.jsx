import moment from 'moment'
import React from 'react'

const SubscriberTable = ({ datas }) => {
    return (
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
                                                Date Added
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
                                                    {faq.email}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="px-6 py-3 whitespace-nowrap">
                                            <div className="">
                                                <span className="text-xs font-medium text-blue">
                                                    {moment(faq.createdAt).format('LLLL')}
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
    )
}

export default SubscriberTable