import BreadChrumb from '@/components/dashboard/BreadChrumb';
import NewsLayout from '@/components/dashboard/news/NewsLayout';
import CompleteAccount from '@/components/dashboard/user/CompleteAccount';
import Balance from '@/components/dashboard/user/savings/Balance';
import Roi from '@/components/dashboard/user/savings/Roi';
import SavingsCard from '@/components/dashboard/user/savings/SavingsCard';
import ContainerCard from '@/components/ui/cards/ContainerCard';
import savings from '@/jsons/savings'
import { EachElement } from "@/utils/Each";

export default function page() {

  const cardBg = [
    { background: '#FFD7F1', },
    { background: '#F1EDFE', },
    { background: '#EFF5F5', },
    { background: '#E8F6FF', },
    { background: '#42BD53', },
  ];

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

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3">

          <EachElement of={savings} render={(item, index) => {

            const colorIndex = index % cardBg.length;
            const cardColor = cardBg[colorIndex];

            return (
                <SavingsCard bg={cardColor.background} title={item.title} desc={item.desc} />
            )

          }} />

        </div>

      </ContainerCard>

      {/* NEWS */}

      <NewsLayout />

    </>
  );
}
