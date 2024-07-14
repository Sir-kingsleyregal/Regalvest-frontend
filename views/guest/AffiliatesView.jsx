import Accordion from '@/components/Accordion'
import GradientBackground from '@/components/GradientBackground'
import ButtonTwo from '@/components/ui/buttons/ButtonTwo'
import BreadCrumb from '@/components/user/BreadCrumb'
import Footer from '@/components/user/Footer'
import Header from '@/components/user/nav/Header'
import Container from '@/containers/Container'
import { ArrowLongRightIcon } from '@heroicons/react/24/outline'
import { ArrowLongDownIcon } from '@heroicons/react/24/solid'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const AffiliatesView = () => {

    const faqData = [
        {
            question: "What Does Regalvest Offer?",
            answer: "Yes, you can try us for free for 30 days. If you want, we’ll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
        },
        {
            question: "From Which Countries Can Regalvest Be Accessed?",
            answer: "Yes, you can try us for free for 30 days. If you want, we’ll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
        },
        {
            question: "Our Mission",
            answer: "Yes, you can try us for free for 30 days. If you want, we’ll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
        }
    ];

    const breadcrumbItems = [
        { label: 'Company', href: '#' },
        { label: 'Affiliates', href: '#' },
    ];

    return (
        <>

            <GradientBackground>

                <Header />

                <BreadCrumb items={breadcrumbItems} title="Become an affiliate partner" desc="Join us in launching our revolutionary financial super app to the global community, and earn rewards by sharing Regalvest with your network. Terms and conditions apply." />

            </GradientBackground>

            <div className='bg-[#f7f7f7] mb-12'>

                <Container>

                    <div className="flex items-center mx-auto pt-6 justify-center flex-wrap gap-y-5">

                        <div className="h-full lg:w-[45%]">

                            <h3 className="text-2xl sm:text-3xl font-bold text-black lg:text-4xl pb-5 tracking-tight">Together we build an ecosystem for everything finance</h3>

                            <p className="text-dark text-xs sm:text-sm pb-4 sm:w-[70%]">
                                Earn passive income with Regalvest's Partners program. Receive payments for the next three years whenever your referrals complete a transaction on the platform."
                            </p>

                            <ButtonTwo className='bg-black mt-3'>Try Regalvest now</ButtonTwo>

                        </div>

                        <div className="relative lg:w-[40%]">
                            <Image src='/images/02.png' width={560} height={600} className=' w-96 m-auto' />
                        </div>

                    </div>

                </Container>

            </div>

            <Container width='max-w-6xl'>

                <div className="p-8 sm:p-10 bg-[#1C1C3D] rounded-3xl">

                    <div className="max-w-lg m-auto text-center text-white">

                        <h3 className="text-lg font-bold lg:text-3xl pb-3 tracking-tight">How to become an Affiliate</h3>

                        <p className="text-[12px] sm:text-xs text-white/50 text-light">
                            Whether you’re saving it, investing it, or just trying to make the most of it, we’ve got a brilliantly easy way to build wealth.
                        </p>

                    </div>

                    <div className="max-w-3xl lg:max-w-4xl mx-auto mt-10">

                        <div className="flex flex-col md:flex-row items-center justify-between gap-x-10 gap-y-8 text-white">

                            <div className="inline-flex flex-col items-center text-center space-y-4 sm:w-[70%]">

                                <div className="bg-white/10 p-8 rounded-full"></div>

                                <h2 className='text-sm text-white font-semibold'>Create an account or Login</h2>
                                <p className='text-[11px] sm:text-xs text-white/60'>Lorem ipsum dolor sit amet consectetur. At phasellus nibh accumsan at arcu sed egestas. Donec pretium dis varius netus.</p>

                            </div>

                            <ArrowLongRightIcon className='w-20 hidden md:block' />
                            <ArrowLongDownIcon className='h-8 block md:hidden' />


                            <div className="inline-flex flex-col items-center text-center space-y-4 sm:w-[70%]">

                                <div className="bg-white/10 p-8 rounded-full"></div>

                                <h2 className='text-sm text-white font-semibold'>Generate your refferal code</h2>
                                <p className='text-[11px] sm:text-xs text-white/60'>Lorem ipsum dolor sit amet consectetur. At phasellus nibh accumsan at arcu sed egestas. Donec pretium dis varius netus.</p>

                            </div>

                            <ArrowLongRightIcon className='w-20 hidden md:block' />
                            <ArrowLongDownIcon className='h-8 block md:hidden' />

                            <div className="inline-flex flex-col items-center text-center space-y-4 sm:w-[70%]">

                                <div className="bg-white/10 p-8 rounded-full"></div>

                                <h2 className='text-sm text-white font-semibold'>Promote and start earning</h2>
                                <p className='text-[11px] sm:text-xs text-white/60'>Lorem ipsum dolor sit amet consectetur. At phasellus nibh accumsan at arcu sed egestas. Donec pretium dis varius netus.</p>

                            </div>

                        </div>

                    </div>

                </div>

            </Container>

            <div className="py-16">

                <Container>

                    <div className="max-w-2xl m-auto mb-10">

                        <div className="text-center space-y-4 mx-auto">

                            <h3 className="text-xl sm:text-2xl font-semibold text-black lg:text-3xl tracking-tight">Benefits of Regalvest’s Affiliate Program</h3>

                            <p className="text-xs sm:w-[85%] mx-auto">Lorem ipsum dolor sit amet consectetur. Sed nisl nullam quam fermentum vulputate ac a facilisis vitae. Ut eget neque at laoreet nulla. Aliquam egestas.</p>

                        </div>

                    </div>

                    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">

                        <div className="bg-[#F6F6F6] rounded-lg p-5 sm:p-6 space-y-5">

                            <h2 className="text-base font-bold tracking-tight max-w-[70%] sm:max-w-[80%]">Unlimited earnings
                                opportunities
                            </h2>

                            <p className="text-xs text-dark tracking-tight leading-6">Lorem ipsum dolor sit amet consectetur. Mauris id nullam fames aliquam sociis. Aliquet in massa diam quam non hendrerit cursus leo sodales. Aliquet dignissim amet amet posuere aliquam pellentesque. Ac dignissim id fames volutpat enim tortor eu cras.Lorem ipsum dolor sit amet consectetur. Mauris id nullam fames aliquam sociis. </p>

                        </div>

                        <div className="bg-[#F6F6F6] rounded-lg p-5 sm:p-6 space-y-5">

                            <h2 className="text-base font-bold tracking-tight max-w-[70%] sm:max-w-[80%]">Unlimited earnings
                                opportunities
                            </h2>

                            <p className="text-xs text-dark tracking-tight leading-6">Lorem ipsum dolor sit amet consectetur. Mauris id nullam fames aliquam sociis. Aliquet in massa diam quam non hendrerit cursus leo sodales. Aliquet dignissim amet amet posuere aliquam pellentesque. Ac dignissim id fames volutpat enim tortor eu cras.Lorem ipsum dolor sit amet consectetur. Mauris id nullam fames aliquam sociis. </p>

                        </div>

                        <div className="bg-[#F6F6F6] rounded-lg p-5 sm:p-6 space-y-5">

                            <h2 className="text-base font-bold tracking-tight max-w-[70%] sm:max-w-[80%]">Unlimited earnings
                                opportunities
                            </h2>

                            <p className="text-xs text-dark tracking-tight leading-6">Lorem ipsum dolor sit amet consectetur. Mauris id nullam fames aliquam sociis. Aliquet in massa diam quam non hendrerit cursus leo sodales. Aliquet dignissim amet amet posuere aliquam pellentesque. Ac dignissim id fames volutpat enim tortor eu cras.Lorem ipsum dolor sit amet consectetur. Mauris id nullam fames aliquam sociis. </p>

                        </div>

                        <div className="bg-[#F6F6F6] rounded-lg p-5 sm:p-6 space-y-5">

                            <h2 className="text-base font-bold tracking-tight max-w-[70%] sm:max-w-[80%]">Unlimited earnings
                                opportunities
                            </h2>

                            <p className="text-xs text-dark tracking-tight leading-6">Lorem ipsum dolor sit amet consectetur. Mauris id nullam fames aliquam sociis. Aliquet in massa diam quam non hendrerit cursus leo sodales. Aliquet dignissim amet amet posuere aliquam pellentesque. Ac dignissim id fames volutpat enim tortor eu cras.Lorem ipsum dolor sit amet consectetur. Mauris id nullam fames aliquam sociis. </p>

                        </div>

                    </div>

                </Container>

            </div>

            <div className="max-w-4xl m-auto pt-10 pb-12">

                <Container>

                    <h2 className='text-lg font-bold lg:text-3xl pb-3 tracking-tight mb-10 text-center'>Frequency asked question</h2>

                    <Accordion data={faqData} />

                    <div className="mt-8 mx-auto text-center">
                        <Link href='/faqs'>
                            <ButtonTwo className='bg-black mx-auto'>See more FAQs</ButtonTwo>
                        </Link>
                    </div>

                </Container>

            </div>

            <Footer />

        </>
    )
}

export default AffiliatesView