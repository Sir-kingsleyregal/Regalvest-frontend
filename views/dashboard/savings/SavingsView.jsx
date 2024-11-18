'use client'
import BreadChrumb from '@/components/dashboard/BreadChrumb';
import NewsLayout from '@/components/dashboard/news/NewsLayout';
import CompleteAccount from '@/components/dashboard/user/CompleteAccount';
// import Balance from '@/components/dashboard/user/savings/Balance';
// import Roi from '@/components/dashboard/user/savings/Roi';
import SavingsCard from '@/components/dashboard/user/savings/SavingsCard';
import SavingsCardLoader from '@/components/dashboard/user/savings/SavingsCardLoader';
import SavingsSideBar from '@/components/dashboard/user/savings/SavingsSideBar';
import ContainerCard from '@/components/ui/cards/ContainerCard';
import { fetchWallet } from '@/redux/features/walletSlice';
import { EachElement } from "@/utils/Each";
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import SavingsTransaction from './SavingsTransaction';

export default function SavingsView({ session }) {

    const dispatch = useDispatch();
    const { accessToken, ...user } = session?.user
    const { loading, savings_packages } = useSelector((state) => state.general)

    useEffect(() => {
        dispatch(fetchWallet())
    }, [dispatch]);

    const cardBg = [
        { background: '#FFD7F1', },
        { background: '#F1EDFE', },
        { background: '#EFF5F5', },
        { background: '#E8F6FF', },
        { background: '#42BD53', },
    ];

    const [open, setOpen] = useState(false)
    const [selectedSavings, setSelectedSavings] = useState({})

    const handleCardClick = (index) => {
        const colorIndex = index % cardBg.length;
        const cardColor = cardBg[colorIndex];
        setSelectedSavings({
            bg: cardColor.background,
            ...savings_packages[index]
        });
        setOpen(true)
    };

    return (
        <>

            <BreadChrumb title='Savings -' desc='Flexible and Fixed Savings opportunities' />

            {/* WALLETS AND FIAT */}

            <div className={`grid gap-3 sm:gap-4 ${user?.kyc ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3 mb-5"
                }`}>

                {/* <Balance />

                <Roi /> */}

                <div className="w-full"></div>

                <div className="w-full"></div>

                {!user?.kyc && (
                    <CompleteAccount />
                )}

            </div>

            <ContainerCard title="Explore Savings">

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3">

                    {loading ? (

                        [...Array(6)].map((_, index) => (
                            <SavingsCardLoader key={index} />
                        ))

                    ) : (

                        <EachElement of={savings_packages} render={(item, index) => {

                            const colorIndex = index % cardBg.length;
                            const cardColor = cardBg[colorIndex];

                            return (
                                <SavingsCard onClick={() => handleCardClick(index)} bg={cardColor.background} title={item.name} desc={item.description} />
                            )

                        }} />

                    )}

                </div>

            </ContainerCard>

            {/* Transactions */}

            <SavingsTransaction token={accessToken} />

            <SavingsSideBar token={accessToken} open={open} setOpen={setOpen} data={selectedSavings} />

        </>
    );
}
