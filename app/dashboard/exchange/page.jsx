import BreadChrumb from "@/components/dashboard/BreadChrumb";
import ContainerCard from "@/components/ui/cards/ContainerCard";
import TradeCard from "@/components/ui/cards/TradeCard";
import { EachElement } from "@/utils/Each";
import exchange from '@/jsons/exchange'

export default function page() {
  return (
    <>

      <BreadChrumb title='Explore' desc='Designed to help you own your future' />

      <ContainerCard title="Exchange" desc="Think Limitless; think Global. Easily exchange local currency across different currency WITH LIVE RATES. The rate will show live rate of both Fiat and Cryptocurrency against major currencies in the world.">


        <div className="grid grid-cols-1 md:w-[70%] gap-3">

          <EachElement of={exchange} render={(item, index) => (
            <TradeCard bg='#E7EAEE40' title={item.title} desc={item.desc} comingsoon={item.comingsoon} />
          )} />


        </div>


      </ContainerCard>

    </>
  );
}
