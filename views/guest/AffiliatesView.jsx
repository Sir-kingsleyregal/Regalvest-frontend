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

            <div className='bg-[#f7f7f7] mb-12 relative py-16'>

                <Container>

                    <div className="flex items-center mx-auto pt-6 justify-center flex-wrap gap-y-5">

                        <div className="h-full lg:w-[45%]">

                            <h3 className="text-2xl sm:text-3xl font-semibold text-black lg:text-4xl pb-5 tracking-tight sm:w-[90%]">Together we build an ecosystem for everything finance</h3>

                            <p className="text-dark text-xs sm:text-sm pb-4 sm:leading-7">
                                Create passive income through Regalvest affiliate program and start earning great commissions immediately. Whether you're a blogger, content creator, influencer, or simply love sharing great recommendations with your friends and community, you can start earning impressive commissions right away. Join our program today and turn your passion into profit by promoting Regalvest to your audience!
                            </p>

                            <ButtonTwo className='bg-black mt-3'>Try Regalvest now</ButtonTwo>

                        </div>

                        {/* <div className="relative lg:w-[40%]">
                            <Image src='/images/0.svg' width={560} height={600} className=' w-96 m-auto' />
                        </div> */}

                        <div className="relative lg:w-[40%[ ">
                            <Image className="lg:max-w-3xl" src="/images/06.svg" alt="stats illustration" width="560" height="600" />
                        </div>

                    </div>

                </Container>

                <img className='absolute top-0 right-0 w-16 sm:w-24 lg:w-auto' src="/images/cloud/01.svg" alt="" />

            </div>

            <Container width='max-w-6xl'>

                <div className="p-8 sm:p-10 bg-[#1C1C3D] rounded-3xl relative">

                    <div className="m-auto text-center text-white z-10">

                        <h3 className="text-lg font-semibold lg:text-2xl pb-3 tracking-tight">Join the Regalvest Affiliate Revolution</h3>

                        <p className="text-[12px] sm:text-xs text-white/50 font-light max-w-lg m-auto sm:leading-6">
                            Ready to unlock incredible earning potential...Watch as your earnings grow with every promotion – it’s that easy to turn your influence into income with Regalvest! Here’s how to become a Regalvest Affiliate:
                        </p>

                    </div>

                    <div className="max-w-4xl lg:max-w-5xl mx-auto mt-10 z-10">

                        <div className="flex flex-col md:flex-row items-center justify-between gap-x-10 gap-y-8 text-white">

                            <div className="inline-flex flex-col items-center text-center space-y-4 ">

                                <div className="bg-white/10 p-8 rounded-full"></div>

                                <h2 className='text-sm text-white font-semibold'>Create an account or Login</h2>

                                <p className='text-[11px] sm:text-[12px] text-white/60'>Curious about how to become an Affiliate? Start by creating your Regalvest account or logging in to your existing one to get started</p>

                            </div>

                            <ArrowLongRightIcon className='w-20 hidden md:block' />
                            <ArrowLongDownIcon className='h-8 block md:hidden' />


                            <div className="inline-flex flex-col items-center text-center space-y-4 ">

                                <div className="bg-white/10 p-8 rounded-full"></div>

                                <h2 className='text-sm text-white font-semibold'>Get your referral link/code</h2>
                                <p className='text-[11px] sm:text-[12px] text-white/60'>Next, you will locate your unique referral link or code at the settings section, that’s your key to earning. .</p>

                            </div>

                            <ArrowLongRightIcon className='w-20 hidden md:block' />
                            <ArrowLongDownIcon className='h-8 block md:hidden' />

                            <div className="inline-flex flex-col items-center text-center space-y-4 ">

                                <div className="bg-white/10 p-8 rounded-full"></div>

                                <h2 className='text-sm text-white font-semibold'>Promote and start earning</h2>
                                <p className='text-[11px] sm:text-[12px] text-white/60'>Finally, promote Regalvest far and wide and watch your earnings soar as you turn every referral into a rewarding opportunity. It's that simple to transform your connections into cash with Regalvest!</p>

                            </div>

                        </div>

                    </div>

                    <img className='absolute top-0 left-0' src="/images/light.png" alt="" />

                </div>

            </Container>

            <div className="py-16">

                <Container>

                    <div className="max-w-2xl m-auto mb-10">

                        <div className="text-center space-y-4 mx-auto">

                            <h3 className="text-xl sm:text-2xl font-semibold text-black lg:text-3xl tracking-tight">Benefits Of Regalvest Affiliate Program</h3>

                            <p className="text-xs sm:w-[85%] mx-auto">Create passive income through Regalvest affiliate program and start earning great commissions immediately.</p>

                        </div>

                    </div>

                    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">

                        <div className="bg-[#F6F6F6] rounded-lg p-5 sm:p-6 space-y-5">

                            <h2 className="text-base font-bold tracking-tight max-w-[70%] sm:max-w-[80%]">Earn Big, Earn Fast
                            </h2>

                            <p className="text-xs text-dark tracking-tight leading-6">Enjoy generous commissions with every referral, maximizing your earnings quickly and effortlessly.. </p>

                        </div>

                        <div className="bg-[#F6F6F6] rounded-lg p-5 sm:p-6 space-y-5">

                            <h2 className="text-base font-bold tracking-tight max-w-[70%] sm:max-w-[80%]">Unlimited Potential
                            </h2>

                            <p className="text-xs text-dark tracking-tight leading-6">There’s no cap on your earnings – the more you refer, the more you make. The sky’s the limit! </p>

                        </div>

                        <div className="bg-[#F6F6F6] rounded-lg p-5 sm:p-6 space-y-5">

                            <h2 className="text-base font-bold tracking-tight max-w-[70%] sm:max-w-[80%]">Effortless Income Stream
                            </h2>

                            <p className="text-xs text-dark tracking-tight leading-6">Generate a steady flow of passive income with minimal effort, thanks to our user-friendly affiliate platform. </p>

                        </div>

                        <div className="bg-[#F6F6F6] rounded-lg p-5 sm:p-6 space-y-5">

                            <h2 className="text-base font-bold tracking-tight max-w-[70%] sm:max-w-[80%]">Comprehensive Support
                            </h2>

                            <p className="text-xs text-dark tracking-tight leading-6">
                                Benefit from dedicated support and resources to help you succeed, from marketing materials to personalized guidance.
                            </p>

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