import PreviousPage from "@/components/dashboard/PreviousPage";
import ContainerCard from "@/components/ui/cards/ContainerCard";
import TradeCard from "@/components/ui/cards/TradeCard";
import bills from '@/jsons/bills';
import { EachElement } from "@/utils/Each";
import Link from "next/link";

export default function Page() {

    const cardBg = [
        { background: '#FFD7F1' },
        { background: '#F1EDFE' },
        { background: '#E8F6FF' },
        { background: '#EFF5F5' },
        { background: '#F9FEED' },
        { background: '#F4F6F6' },
        { background: '#E7EAEE40' }
    ];

    const getRandomIndex = () => Math.floor(Math.random() * cardBg.length);

    return (
        <>
            <PreviousPage />

            <ContainerCard title="RegalPay" desc="Bill & Utilities payments, Remittance, Regalpay Card, Betting, Merchaint API, etc">

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3">

                    <EachElement of={bills} render={(item, index) => {

                        const randomIndex = getRandomIndex();
                        const cardColor = cardBg[randomIndex];

                        return (

                            <Link href={`${item.link}`} key={index}>
                                <TradeCard bg={cardColor.background} title={item.title} desc={item.desc} />
                            </Link>

                        );

                    }} />

                </div>

            </ContainerCard>
        </>
    );
}
