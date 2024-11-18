import React from 'react'
import Accordion from '../Accordion';
import { useSelector } from 'react-redux';

const FaqPage = () => {

    const faqData = useSelector((state) => state.general.faq);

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