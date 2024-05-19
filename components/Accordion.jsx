'use client'
import { MinusCircleIcon, PlusCircleIcon } from '@heroicons/react/24/outline';
import React, { useState } from 'react';

function Accordion({ data }) {
    const [activeAccordion, setActiveAccordion] = useState(0);

    const toggleAccordion = (index) => {
        setActiveAccordion(index === activeAccordion ? null : index);
    };

    return (
        <div className="hs-accordion-group space-y-4">
            {data.map((item, index) => (
                <div
                    key={index}
                    className={`bg-white ${activeAccordion === index ? 'active gradient-shadow' : ''} rounded-md border border-[#EAEAEA] p-3 transition-shadow duration-300 ease-in-out`}
                >
                    <button
                        onClick={() => toggleAccordion(index)}
                        className={`hs-accordion-toggle group inline-flex items-center justify-between gap-x-3 w-full text-xs md:text-sm font-medium tracking-tight ${activeAccordion === index && 'pb-3'} text-left text-black transition`}
                        aria-controls={`hs-accordion-content-${index}`}
                    >
                        {item.question}

                        {activeAccordion === index ? (
                            <MinusCircleIcon className="h-5 w-5 text-primary" />
                        ) : (
                            <PlusCircleIcon className="h-5 w-5 text-primary" />
                        )}
                    </button>

                    <div
                        id={`hs-accordion-content-${index}`}
                        className={`hs-accordion-content ${activeAccordion === index ? 'block opacity-100 transform translate-y-0' : 'hidden opacity-0 transform -translate-y-4'} w-full overflow-hidden transition-transform duration-300 ease-in-out`}
                    >
                        <p className="text-black font-light text-xs w-[95%] md:w-[90%]">
                            {item.answer}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Accordion;
