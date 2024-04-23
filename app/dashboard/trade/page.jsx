import ContainerCard from "@/components/ui/cards/ContainerCard";
import TradeCard from "@/components/ui/cards/TradeCard";
import trades from '@/jsons/trade'
import { EachElement } from "@/utils/Each";

export default function page() {
  return (
    <>

      <ContainerCard title="Trade" desc="Lorem ipsum dolor sit amet consectetur. Adipiscing tellus est eros justo ultrices. Amet dictum turpis ut metus. Ut orci senectus eu a massa arcu non in lorem.">


        <div className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5">

          <EachElement of={trades} render={(item, index) => (
            <TradeCard bg='#F4F6F6' title={item.title} desc={item.desc} comingsoon={item.comingsoon} />
          )} />

        </div>


      </ContainerCard>

    </>
  );
}
