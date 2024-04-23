import BreadChrumb from '@/components/dashboard/BreadChrumb';
import NewsLayout from '@/components/dashboard/news/NewsLayout';
import CompleteAccount from '@/components/dashboard/user/CompleteAccount';
import Balance from '@/components/dashboard/user/savings/Balance';
import Roi from '@/components/dashboard/user/savings/Roi';
import ContainerCard from '@/components/ui/cards/ContainerCard';

export default function page() {
  return (
    <>

      <BreadChrumb title='Savings -' desc='Flexible and Fixed Savings opportunities' />

      {/* WALLETS AND FIAT */}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">

        <Balance />

        <Roi />

        <CompleteAccount />

      </div>

      <ContainerCard title="Explore Savings">


      </ContainerCard>

      {/* NEWS */}

      <NewsLayout />

    </>
  );
}
