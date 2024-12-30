'use client';

import { MinusCircleIcon, PlusCircleIcon } from '@heroicons/react/24/outline';
import React, { useState, useRef, useEffect } from 'react';

function Accordion({ data }) {

    const [activeAccordion, setActiveAccordion] = useState(0);
    const contentRefs = useRef([]);

    const toggleAccordion = (index) => {
        setActiveAccordion(index === activeAccordion ? null : index);
    };

    useEffect(() => {
        contentRefs.current.forEach((ref, idx) => {
            if (ref) {
                ref.style.maxHeight = idx === activeAccordion ? `${ref.scrollHeight}px` : '0';
            }
        });
    }, [activeAccordion]);

    return (
        <div className="hs-accordion-group space-y-4">
            {data.map((item, index) => (
                <div key={item.id} className={`bg-white ${activeAccordion === index ? 'active gradient-shadow' : ''} rounded-md border border-[#EAEAEA] p-5 transition-shadow duration-300 ease-in-out`}>

                    <button onClick={() => toggleAccordion(index)}
                        className={`hs-accordion-toggle group inline-flex items-center justify-between gap-x-3 w-full text-xs md:text-sm font-semibold tracking-tight ${activeAccordion === index && 'pb-3'} text-left text-black transition`}
                        aria-controls={`hs-accordion-content-${item.id}`}>
                        {item.question}

                        {activeAccordion === index ? (
                            <MinusCircleIcon className="h-5 w-5 text-primary" />
                        ) : (
                            <PlusCircleIcon className="h-5 w-5 text-primary" />
                        )}
                    </button>

                    <div ref={(el) => (contentRefs.current[index] = el)}
                        id={`hs-accordion-content-${item.id}`}

                        className={`hs-accordion-content w-full overflow-hidden transition-all duration-300 ease-in-out`}
                        style={{
                            maxHeight: activeAccordion === index ? `${contentRefs.current[index]?.scrollHeight}px` : '0',
                        }}>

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
