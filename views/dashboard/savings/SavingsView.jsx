'use client'
import BreadChrumb from '@/components/dashboard/BreadChrumb';
import CompleteAccount from '@/components/dashboard/user/CompleteAccount';
// import Balance from '@/components/dashboard/user/savings/Balance';
// import Roi from '@/components/dashboard/user/savings/Roi';
import SavingsCard from '@/components/dashboard/user/savings/SavingsCard';
import SavingsCardLoader from '@/components/dashboard/user/savings/SavingsCardLoader';
import SavingsSideBar from '@/components/dashboard/user/savings/SavingsSideBar';
import ContainerCard from '@/components/ui/cards/ContainerCard';
import { EachElement } from "@/utils/Each";
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import SavingsTransaction from './SavingsTransaction';
import usersService from '@/services/usersService';

export default function SavingsView({ session }) {

    const { accessToken, ...user } = session?.user
    const { loading, savings_packages } = useSelector((state) => state.general)
    const [savings, setSavings] = useState([])
    const [refetch, setRefetch] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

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

    // FETCH SAVINGS BALANACE FOR PLANS
    const fetchSavingsBalance = async () => {
        setIsLoading(true)
        const response = await usersService.getSavingsBlanace(accessToken)
        setSavings(response?.data)
    }

    useEffect(() => {
        fetchSavingsBalance();
        setIsLoading(flase)
    }, [refetch, accessToken]);

    return (
        <>

            <BreadChrumb title='Savings -' desc='Flexible and Fixed Savings opportunities' />

            {/* WALLETS AND FIAT */}

            <div className={`grid gap-3 sm:gap-4 ${user?.kyc && user?.nok ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3 mb-5"
                }`}>

                {/* <Balance />

                <Roi /> */}

                <div className="w-full"></div>

                <div className="w-full"></div>

                {!user?.kyc && !user?.nok && (
                    <CompleteAccount />
                )}


            </div>

            <ContainerCard title="Explore Savings">

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3">

                    {loading || isLoading ? (

                        [...Array(6)].map((_, index) => (
                            <SavingsCardLoader key={index} />
                        ))

                    ) : (

                        <EachElement of={savings_packages} render={(item, index) => {

                            const colorIndex = index % cardBg.length;
                            const cardColor = cardBg[colorIndex];

                            const savingsBalance = savings.find(savingsItem => savingsItem.package_id === item.id);
                            const totalAmountSaved = savingsBalance ? savingsBalance.total_amount_saved : '0.00';


                            return (
                                <SavingsCard onClick={() => handleCardClick(index)} bg={cardColor.background} title={item.name} desc={item.description} currency={item?.currency} totalAmountSaved={totalAmountSaved} />
                            )

                        }} />

                    )}

                </div>

            </ContainerCard>

            {/* Transactions */}

            <SavingsTransaction token={accessToken} refetch={refetch} />

            <SavingsSideBar token={accessToken} open={open} setOpen={setOpen} data={selectedSavings} setRefetch={setRefetch} />

        </>
    );
}
