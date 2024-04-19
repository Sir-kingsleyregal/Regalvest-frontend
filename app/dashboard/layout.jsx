'use client'

import SideBar from "@/components/dashboard/SideBar";

const DashboardLayout = ({ children }) => {

    return (
        <div className='m-0 text-base antialiased'>
            <SideBar />
            <main className="relative h-full max-h-screen transition-all duration-200 ease-soft-in-out xl:ml-[17rem]">
                <div className="w-full p-3 md:p-6 mx-auto bg-[#F4F7FE]">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
