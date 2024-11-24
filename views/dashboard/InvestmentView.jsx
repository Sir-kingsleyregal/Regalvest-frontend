'use client'
import BreadChrumb from '@/components/dashboard/BreadChrumb';
import NewsLayout from '@/components/dashboard/news/NewsLayout';
import CompleteAccount from '@/components/dashboard/user/CompleteAccount';
import Balance from '@/components/dashboard/user/invest/Balance';
import Roi from '@/components/dashboard/user/invest/Roi';
import WealthCard from '@/components/dashboard/user/invest/WealthCard';
import Portfolio from '@/components/dashboard/user/invest/portfolio/Portfolio';
import ContainerCard from '@/components/ui/cards/ContainerCard';
import investjson from '@/jsons/invest'
import { EachElement } from '@/utils/Each';

export default function InvestmentView({ session }) {

    const { accessToken, ...user } = session?.user

    return (
        <>

            <BreadChrumb title='Investify' desc='Designed to help you own your future' />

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

            {/* PORTFOLIO */}

            <ContainerCard title="Your Portfolio">

                <Portfolio />

            </ContainerCard>

            {/* BUILD WEALTH */}

            <ContainerCard title="Build Wealth" desc="Tell us how wealthy you want to be at retirement and we'll build a personalized investment plan for you.">

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-3 md:gap-5">

                    <EachElement of={investjson} render={(item, index) => (

                        <WealthCard item={item} />

                    )} />

                </div>

            </ContainerCard>

            {/* NEWS */}

            <NewsLayout />

        </>
    );
}
