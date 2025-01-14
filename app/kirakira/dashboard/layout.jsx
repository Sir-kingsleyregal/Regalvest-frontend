'use client'

import SideBar from "@/components/dashboard/admin/SideBar";
import NavBar from "@/components/dashboard/navbar/Navbar";
import { fetchOverviewChart, fetchPercentageChart } from "@/redux/features/chartSlice";
import { fetchCryptoCurrency, fetchFiatCurrency, selectCryptoCurrency, selectFiatCurrency } from "@/redux/features/generalSlice";
import { fetchInCategory } from "@/redux/features/investmentSlice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { useDispatch } from "react-redux";

const DashboardLayout = ({ children }) => {

    const [open, setOpen] = useState(false);

    const dispatch = useDispatch();

    const fiat_wallet = useSelector(selectFiatCurrency)
    const { categories } = useSelector((state) => state.investment);
    const { overview, percentage } = useSelector((state) => state.chart);

    useEffect(() => {
        if (fiat_wallet.length === 0) dispatch(fetchFiatCurrency());
        if (categories.length === 0) dispatch(fetchInCategory());
        if (!overview) dispatch(fetchOverviewChart());
        if (!percentage) dispatch(fetchPercentageChart());
    }, [
        dispatch
    ]);

    return (
        <div className='m-0 text-base antialiased !font-Llfga'>

            <SideBar open={open} setOpen={setOpen} />

            <main className="relative h-full max-h-screen transition-all duration-200 ease-soft-in-out xl:ml-[16rem] 2xl:ml-[16rem]">

                <NavBar open={open} setOpen={setOpen} />

                <div className="w-full p-3 md:p-6 m-auto overflow-x-hidden bg-[#F4F7FE]">

                    {children}

                </div>

            </main>
        </div>
    );
};

export default DashboardLayout;
