import BreadChrumb from "@/components/dashboard/BreadChrumb";
import ContainerCard from "@/components/ui/cards/ContainerCard";
import TradeCard from "@/components/ui/cards/TradeCard";
import pays from '@/jsons/pay'
import { EachElement } from "@/utils/Each";
import Link from "next/link";

export default function page() {

  const cardBg = [
    { background: '#FFD7F1', },
    { background: '#F1EDFE', },
    { background: '#E8F6FF', },
    { background: '#EFF5F5', },
    { background: '#F9FEED', },
    { background: '#F4F6F6', }
  ];

  return (
    <>

      <BreadChrumb title='RegalPay' desc='Designed to help you own your future' />

      <ContainerCard title="RegalPay" desc="We help you invest and manage your money into a portfolio of expertly selected US stocks based on their long-term growth opportunities and quality earnings">

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3">

          <EachElement of={pays} render={(item, index) => {

            const colorIndex = index % cardBg.length;
            const cardColor = cardBg[colorIndex];

            return (
              <Link href={`${item.link}`} key={index}>
                <TradeCard bg={cardColor.background} title={item.title} desc={item.desc} />
              </Link>
            )

          }} />

        </div>


      </ContainerCard>

    </>
  );
}
