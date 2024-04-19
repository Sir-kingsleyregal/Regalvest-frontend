'use client'

import NavBar from "@/components/dashboard/navbar/Navbar";
import SideBar from "@/components/dashboard/sidebar/SideBar";

const DashboardLayout = ({ children }) => {

    return (
        <div className='m-0 text-base antialiased'>

            <SideBar />

            <main className="relative h-full max-h-screen transition-all duration-200 ease-soft-in-out xl:ml-[16rem] 2xl:ml-[16rem]">

                <NavBar />

                <div className="w-full p-3 md:p-6 mx-auto bg-[#F4F7FE]">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
