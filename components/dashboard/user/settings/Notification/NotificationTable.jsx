import React from "react";

const NotificationTable = () => {
    return (
        <div className="mx-auto">
            <div className="flex flex-col">
                <div className="-m-1.5 overflow-x-auto">
                    <div className="p-1.5 min-w-full inline-block align-middle">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-white">
                                <tr>
                                    <th
                                        scope="col"
                                        className="pr-6 py-3 text-left whitespace-nowrap"
                                    >
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-xs font-normal tracking-wide text-[#A3AED0] ">
                                                Type
                                            </span>
                                        </div>
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap"
                                    >
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-xs font-normal tracking-wide text-[#A3AED0] ">
                                                CALL
                                            </span>
                                        </div>
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap"
                                    >
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-xs font-normal tracking-wide text-[#A3AED0] ">
                                                EMAIL
                                            </span>
                                        </div>
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left whitespace-nowrap"
                                    >
                                        <div className="flex items-center gap-x-2">
                                            <span className="text-xs font-normal tracking-wide text-[#A3AED0] ">
                                                SMS
                                            </span>
                                        </div>
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                <tr>
                                    <td className="pr-6 py-3 whitespace-nowrap">
                                        <div className="pr-2">
                                            <span className="block text-sm font-medium text-blue ">
                                                Reminders
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-3 whitespace-nowrap">
                                        {/* Active SVG content for CALL */}
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="16"
                                            height="16"
                                            viewBox="0 0 16 16"
                                            fill="none"
                                        >
                                            <circle cx="8" cy="8" r="7" stroke="#00BA6C" stroke-width="2" />
                                            <path
                                                d="M10.4124 5.52791C10.4056 5.53409 10.3992 5.54067 10.3933 5.54761L7.07749 9.51056L5.07921 7.63521C4.94347 7.51657 4.76393 7.45197 4.57843 7.45504C4.39292 7.45811 4.21592 7.52861 4.08473 7.65167C3.95353 7.77474 3.87838 7.94076 3.87511 8.11478C3.87184 8.28879 3.9407 8.4572 4.06718 8.58453L6.59344 10.9551C6.66149 11.0189 6.74253 11.0691 6.83172 11.1028C6.92092 11.1365 7.01643 11.153 7.11257 11.1513C7.20871 11.1496 7.30351 11.1298 7.39131 11.093C7.47911 11.0563 7.55811 11.0033 7.6236 10.9372L11.4349 6.46827C11.5647 6.3405 11.6357 6.16995 11.6325 5.99349C11.6293 5.81704 11.5522 5.64885 11.4178 5.52531C11.2835 5.40176 11.1027 5.33277 10.9145 5.33325C10.7264 5.33374 10.546 5.40366 10.4124 5.52791Z"
                                                fill="#00BA6C"
                                            />
                                        </svg>
                                    </td>
                                    <td className="px-6 py-3 whitespace-nowrap">
                                        {/* Active SVG content for EMAIL */}
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="16"
                                            height="16"
                                            viewBox="0 0 16 16"
                                            fill="none"
                                        >
                                            <circle cx="8" cy="8" r="7" stroke="#00BA6C" stroke-width="2" />
                                            <path
                                                d="M10.4124 5.52791C10.4056 5.53409 10.3992 5.54067 10.3933 5.54761L7.07749 9.51056L5.07921 7.63521C4.94347 7.51657 4.76393 7.45197 4.57843 7.45504C4.39292 7.45811 4.21592 7.52861 4.08473 7.65167C3.95353 7.77474 3.87838 7.94076 3.87511 8.11478C3.87184 8.28879 3.9407 8.4572 4.06718 8.58453L6.59344 10.9551C6.66149 11.0189 6.74253 11.0691 6.83172 11.1028C6.92092 11.1365 7.01643 11.153 7.11257 11.1513C7.20871 11.1496 7.30351 11.1298 7.39131 11.093C7.47911 11.0563 7.55811 11.0033 7.6236 10.9372L11.4349 6.46827C11.5647 6.3405 11.6357 6.16995 11.6325 5.99349C11.6293 5.81704 11.5522 5.64885 11.4178 5.52531C11.2835 5.40176 11.1027 5.33277 10.9145 5.33325C10.7264 5.33374 10.546 5.40366 10.4124 5.52791Z"
                                                fill="#00BA6C"
                                            />
                                        </svg>
                                    </td>
                                    <td className="px-6 py-3 whitespace-nowrap">
                                        {/* Active SVG content for SMS */}
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="16"
                                            height="16"
                                            viewBox="0 0 16 16"
                                            fill="none"
                                        >
                                            <circle cx="8" cy="8" r="7" stroke="#00BA6C" stroke-width="2" />
                                            <path
                                                d="M10.4124 5.52791C10.4056 5.53409 10.3992 5.54067 10.3933 5.54761L7.07749 9.51056L5.07921 7.63521C4.94347 7.51657 4.76393 7.45197 4.57843 7.45504C4.39292 7.45811 4.21592 7.52861 4.08473 7.65167C3.95353 7.77474 3.87838 7.94076 3.87511 8.11478C3.87184 8.28879 3.9407 8.4572 4.06718 8.58453L6.59344 10.9551C6.66149 11.0189 6.74253 11.0691 6.83172 11.1028C6.92092 11.1365 7.01643 11.153 7.11257 11.1513C7.20871 11.1496 7.30351 11.1298 7.39131 11.093C7.47911 11.0563 7.55811 11.0033 7.6236 10.9372L11.4349 6.46827C11.5647 6.3405 11.6357 6.16995 11.6325 5.99349C11.6293 5.81704 11.5522 5.64885 11.4178 5.52531C11.2835 5.40176 11.1027 5.33277 10.9145 5.33325C10.7264 5.33374 10.546 5.40366 10.4124 5.52791Z"
                                                fill="#00BA6C"
                                            />
                                        </svg>
                                    </td>
                                </tr>
                                {/* You can add more rows with different user types here */}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NotificationTable;
