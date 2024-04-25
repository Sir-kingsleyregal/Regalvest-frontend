'use client'
import BreadChrumb from '@/components/dashboard/BreadChrumb';
import NewsLayout from '@/components/dashboard/news/NewsLayout';
import CompleteAccount from '@/components/dashboard/user/CompleteAccount';
import Balance from '@/components/dashboard/user/invest/Balance';
import Roi from '@/components/dashboard/user/invest/Roi';
import WealthCard from '@/components/dashboard/user/invest/WealthCard';
import Portfolio from '@/components/dashboard/user/invest/portfolio/Portfolio';
import ContainerCard from '@/components/ui/cards/ContainerCard';

export default function page() {


  return (
    <>

      <BreadChrumb title='Investify' desc='Designed to help you own your future' />

      {/* WALLETS AND FIAT */}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">

        <Balance />

        <Roi />

        <CompleteAccount />

      </div>

      {/* PORTFOLIO */}

      <ContainerCard title="Your Portfolio">

        <Portfolio />

      </ContainerCard>

      {/* BUILD WEALTH */}

      <ContainerCard title="Build Wealth" desc="Tell us how wealthy you want to be at retirement and we'll build a personalized investment plan for you.">

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-3 md:gap-5">

          <WealthCard />

          <WealthCard />

          <WealthCard />

          <WealthCard />

        </div>

      </ContainerCard>

      {/* NEWS */}

      <NewsLayout />

    </>
  );
}
