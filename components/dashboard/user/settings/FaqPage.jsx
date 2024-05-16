import Accordion from '@/components/Accordion'
import React from 'react'

const FaqPage = () => {

    const faqData = [
        {
            question: "How many consumers do you have on the platform?",
            answer: "More than 150,000 users from all around Nigeria regularly make purchases on the platform. We are Nigeria's biggest B2C platform.",
        },
        {
            question: "How does the order fulfilment process work?",
            answer: "More than 150,000 users from all around Nigeria regularly make purchases on the platform. We are Nigeria's biggest B2C platform.",
        },
        {
            question: "How does the order fulfilment process work?",
            answer: "More than 150,000 users from all around Nigeria regularly make purchases on the platform. We are Nigeria's biggest B2C platform.",
        },
        {
            question: "How does the order fulfilment process work?",
            answer: "More than 150,000 users from all around Nigeria regularly make purchases on the platform. We are Nigeria's biggest B2C platform.",
        },
        {
            question: "How does the order fulfilment process work??",
            answer: "More than 150,000 users from all around Nigeria regularly make purchases on the platform. We are Nigeria's biggest B2C platform.",
        },
    ];

    return (
        <>

            <div className="max-w-3xl mx-auto my-5">

                <div className='mb-10 text-center'>
                    <h2 className="font-semibold text-base"> Frequency Asked Questions </h2>
                    <p className="text-xs text-black/60">Everything you need to know about the investment</p>
                </div>

                <Accordion data={faqData} />

            </div>

        </>
    )
}

export default FaqPage