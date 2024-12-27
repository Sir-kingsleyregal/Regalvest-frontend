'use client'
import BreadChrumb from '@/components/dashboard/BreadChrumb';
import Empty from '@/components/dashboard/Empty';
import NewsLayout from '@/components/dashboard/news/NewsLayout';
import CompleteAccount from '@/components/dashboard/user/CompleteAccount';
import WealthCard from '@/components/dashboard/user/invest/WealthCard';
import Portfolio from '@/components/dashboard/user/invest/portfolio/Portfolio';
import ContainerCard from '@/components/ui/cards/ContainerCard';
import { EachElement } from '@/utils/Each';
import { useSelector } from 'react-redux';

export default function InvestmentView({ session }) {

    const { accessToken, ...user } = session?.user
    const { categories, loading } = useSelector((state) => state.investment);

    return (
        <>

            <BreadChrumb title='Investify' desc='Designed to help you own your future' />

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

            {/* PORTFOLIO */}

            <ContainerCard title="Your Portfolio">

                <Portfolio />

            </ContainerCard>

            {/* BUILD WEALTH */}

            <ContainerCard title="Build Wealth" desc="Tell us how wealthy you want to be at retirement and we'll build a personalized investment plan for you.">

                {loading ? (

                    <div className="flex justify-center items-center h-full py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500">
                        </div>
                    </div>

                ) : !categories.length ? (

                    <div className="py-12">
                        
                        <Empty content="No Investment Category Avaiable" />

                    </div>

                ) : (

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-3 md:gap-5">

                        <EachElement of={categories} render={(item, index) => (

                            <WealthCard item={item} />

                        )} />

                    </div>

                )}

            </ContainerCard>

            {/* NEWS */}

            <NewsLayout />

        </>
    );
}
