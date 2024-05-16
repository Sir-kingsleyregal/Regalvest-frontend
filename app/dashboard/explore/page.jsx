import BreadChrumb from "@/components/dashboard/BreadChrumb";
import ContainerCard from "@/components/ui/cards/ContainerCard";
import TradeCard from "@/components/ui/cards/TradeCard";
import explore from '@/jsons/explore'
import { EachElement } from "@/utils/Each";

export default function page() {
  return (
    <>

      <BreadChrumb title='Explore' desc='Designed to help you own your future' />

      <ContainerCard title="Explore" desc="We help you invest and manage your money into a portfolio of expertly selected US stocks based on their long-term growth opportunities and quality earnings">


        <div className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3">

          <EachElement of={explore} render={(item, index) => (
            <TradeCard bg='#E7EAEE40' title={item.title} desc={item.desc} comingsoon={item.comingsoon} />
          )} />

        </div>


      </ContainerCard>

    </>
  );
}
