'use client'
import { MinusCircleIcon, PlusCircleIcon } from '@heroicons/react/24/outline';
import React, { useState } from 'react';

function Accordion({ data }) {

    const [activeAccordion, setActiveAccordion] = useState(null);

    const toggleAccordion = (index) => {
        setActiveAccordion(index === activeAccordion ? null : index);
    };

    return (
        <div className="hs-accordion-group">
            {data.map((item, index) => (
                <div
                key={index}
                className={`hs-accordion ${activeAccordion === index ? 'active' : ''} border-b border-[#E0E5F2] py-5`}
            >
                <button
                    onClick={() => toggleAccordion(index)}
                    className={`hs-accordion-toggle group inline-flex items-center justify-between gap-x-5 w-full  text-sm font-medium tracking-tight ${activeAccordion === index && 'pb-3'} text-left text-black transition`}
                    aria-controls={`hs-accordion-content-${index}`}
                >
                    {item.question}

                    {activeAccordion === index ? (
                        <PlusCircleIcon className="max-w-6 max-h-6 w-full text-success" />
                    ) : (
                        <MinusCircleIcon className="max-w-6 max-h-6 w-full text-success" />
                    )}

                </button>

                <div
                    id={`hs-accordion-content-${index}`}
                    className={`hs-accordion-content ${activeAccordion === index ? 'block opacity-100 transform translate-y-0' : 'hidden opacity-0 transform -translate-y-4'} w-full overflow-hidden transition-transform duration-300 ease-in-out`}
                >
                    <p className="text-black text-xs w-[95%] md:w-[90%]">
                        {item.answer}
                    </p>
                </div>

            </div>
            ))}
        </div>
    );
}

export default Accordion;
