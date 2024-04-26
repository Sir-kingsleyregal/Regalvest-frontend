import DialogContainer from '@/components/ui/modals/Dialog'
import { XCircleIcon } from '@heroicons/react/24/outline'
import { MinusCircleIcon, PlusCircleIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'
import React, { useCallback, useState } from 'react'
import avatar from '@/public/images/dashboard/faq-avatar.png'

const InvestmentFaq = ({ open, setOpen }) => {

    const closeDialog = () => {
        setOpen(false)
    }

    const [activeAccordion, setActiveAccordion] = useState(0);

    const toggleAccordion = useCallback((index) => {
        if (index === activeAccordion) {
            setActiveAccordion(null);
        } else {
            setActiveAccordion(index);
        }
    }, [activeAccordion]);

    const faqData = [
        {
            question: "Real Estate",
            answer: "Lorem ipsum dolor sit amet consectetur. Vestibulum neque malesuada ultrices sociis sollicitudin scelerisque. Lorem ipsum dolor sit amet consectetur. Vestibulum neque malesuada ultrices sociis sollicitudin scelerisque. Lorem ipsum dolor sit amet consectetur. Vestibulum neque malesuada ultrices sociis sollicitudin scelerisque. ",
        },
        {
            question: "Stock",
            answer: "Lorem ipsum dolor sit amet consectetur. Vestibulum neque malesuada ultrices sociis sollicitudin scelerisque. Lorem ipsum dolor sit amet consectetur. Vestibulum neque malesuada ultrices sociis sollicitudin scelerisque. Lorem ipsum dolor sit amet consectetur. Vestibulum neque malesuada ultrices sociis sollicitudin scelerisque. ",
        },
        {
            question: "Crypto",
            answer: "Lorem ipsum dolor sit amet consectetur. Vestibulum neque malesuada ultrices sociis sollicitudin scelerisque. Lorem ipsum dolor sit amet consectetur. Vestibulum neque malesuada ultrices sociis sollicitudin scelerisque. Lorem ipsum dolor sit amet consectetur. Vestibulum neque malesuada ultrices sociis sollicitudin scelerisque. ",
        },
        {
            question: "Farm",
            answer: "Lorem ipsum dolor sit amet consectetur. Vestibulum neque malesuada ultrices sociis sollicitudin scelerisque. Lorem ipsum dolor sit amet consectetur. Vestibulum neque malesuada ultrices sociis sollicitudin scelerisque. Lorem ipsum dolor sit amet consectetur. Vestibulum neque malesuada ultrices sociis sollicitudin scelerisque. ",
        }
    ];

    return (
        <DialogContainer open={open} onClose={closeDialog} backdropClick={false} size="small" >

            <div className="py-2">

                <div className="flex flex-col justify-start px-5 sm:px-8 pt-8">

                    <div className="flex items-center justify-between border-b pb-4">

                        <div>
                            <h2 className="font-semibold text-base"> Frequency Asked Questions </h2>
                            <p className="text-xs text-black/60">Everything you need to know about the investment</p>
                        </div>

                        <div className='cursor-pointer' onClick={closeDialog}>
                            <XCircleIcon className='h-8 w-8 text-[#D4D4D8]' />
                        </div>

                    </div>

                </div>

                <div className="hs-accordion-group px-5 sm:px-8 mt-8 pb-8">

                    {faqData.map((item, index) => (
                        <div
                            key={index}
                            className={`hs-accordion ${activeAccordion === index ? 'active' : ''} border-b border-[#E0E5F2] py-3`}
                        >
                            <button
                                onClick={() => toggleAccordion(index)}
                                className={`hs-accordion-toggle group inline-flex items-center justify-between gap-x-3 w-full text-xs font-medium ${activeAccordion === index && 'pb-3'} text-left text-black transition`}
                                aria-controls={`hs-accordion-content-${index}`}
                            >
                                {item.question}

                                {activeAccordion === index ? (
                                    <PlusCircleIcon className="h-6 w-6 text-primary" />
                                ) : (
                                    <MinusCircleIcon className="h-6 w-6 text-primary" />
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

                <div className="w-[350px] rounded-lg flex flex-col gap-y-1.5 my-10 p-5 bg-[#F9FAFB] text-center m-auto items-center">

                    <Image src={avatar} width={123} height={60} className='w-20 mb-2' />

                    <p className="text-center text-black text-sm font-medium">Still have questions?</p>

                    <p className="text-center text-[#667085] text-xs leading-4">Need more clarity? Please chat to our friendly team.</p>

                    <button className="btn btn-primary mt-2 rounded-lg py-2 px-3 text-xs text-white leading-normal">
                        Chat now
                    </button>

                </div>

            </div>

        </DialogContainer>
    )
}

export default InvestmentFaq