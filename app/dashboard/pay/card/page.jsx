'use client'
import PreviousPage from "@/components/dashboard/PreviousPage";
import PhysicalCard from "@/components/dashboard/user/pay/PhysicalCard";
import VirtualCard from "@/components/dashboard/user/pay/VirtualCard";
import Tabs from "@/components/ui/Tabs";
import ContainerCard from "@/components/ui/cards/ContainerCard";
import { useState } from "react";

export default function Page() {

    const tabs = [
        { label: "Physical Card", value: "physical" },
        { label: "Virtual Card", value: "virtual" },
    ]

    const [active, setActive] = useState(tabs[0].value)

    return (
        <>
            <PreviousPage />

            <ContainerCard title="Cards" desc="Make payments easily with the Regalpay virtual credit and debit cards. You can spend both fiat and crypto using a virtual card or request for a Physical Card that works on all ATMs worldwide, powered by Visa and Mastercard.">

                <Tabs tabs={tabs} active={active} setActive={setActive} />

                <div className="border-t mt-5 pt-5">

                    { active === 'physical' && <PhysicalCard /> }

                    { active === 'virtual' && <VirtualCard /> }

                </div>


            </ContainerCard>
        </>
    );
}
