'use client'

import NavBar from "@/components/dashboard/navbar/Navbar";
import SideBar from "@/components/dashboard/sidebar/SideBar";
import { fetchBankDetails, selectbank } from "@/redux/features/bankSlice";
import { fetchOverviewChart, fetchPercentageChart } from "@/redux/features/chartSlice";
import { fetchCompanyDetails, fetchCryptoCurrency, fetchFaqs, fetchFiatCurrency, fetchSavingsPackages, selectCryptoCurrency, selectFiatCurrency, selectsavings_packages } from "@/redux/features/generalSlice";
import { fetchInCategory, fetchInPlan } from "@/redux/features/investmentSlice";
import { fetchWallet } from "@/redux/features/walletSlice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const DashboardLayout = ({ children }) => {

    const [open, setOpen] = useState(false);
    const dispatch = useDispatch();

    const faq = useSelector((state) => state.general.faq);
    const companyDetails = useSelector((state) => state.general.companyDetails);
    const fiat_wallet = useSelector(selectFiatCurrency)
    const crypto_wallet = useSelector(selectCryptoCurrency)
    const savingsPackages = useSelector(selectsavings_packages);
    const bankDetails = useSelector(selectbank);
    const wallet = useSelector((state) => state.wallet.wallet);
    const { categories, plans } = useSelector((state) => state.investment);
    const { overview, percentage } = useSelector((state) => state.chart);
    

    useEffect(() => {
        if (savingsPackages.length === 0) dispatch(fetchSavingsPackages());
        if (fiat_wallet.length === 0) dispatch(fetchFiatCurrency());
        if (crypto_wallet.length === 0) dispatch(fetchCryptoCurrency());
        if (faq.length === 0) dispatch(fetchFaqs());
        if (!companyDetails) dispatch(fetchCompanyDetails());
        if (!bankDetails) dispatch(fetchBankDetails());
        if (!overview) dispatch(fetchOverviewChart());
        if (!percentage) dispatch(fetchPercentageChart());
        if (wallet.length === 0) dispatch(fetchWallet());
        if (categories.length === 0) dispatch(fetchInCategory());
        if (plans.length === 0) dispatch(fetchInPlan());
    }, [
        dispatch
    ]);

    return (
        <div className='m-0 text-base antialiased !font-Llfga'>

            <SideBar open={open} setOpen={setOpen} />

            <main className="relative h-full max-h-screen transition-all duration-200 ease-soft-in-out xl:ml-[16rem] 2xl:ml-[16rem]">

                <NavBar role='user' open={open} setOpen={setOpen} />

                <div className="w-full p-3 md:p-6 m-auto overflow-x-hidden bg-[#F4F7FE]">
                    {children}
                </div>

            </main>
        </div>
    );
};

export default DashboardLayout;
