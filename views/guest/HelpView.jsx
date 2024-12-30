'use client'

import Accordion from "@/components/Accordion";
import GradientBackground from "@/components/GradientBackground";
import SearchIcon from "@/components/icons/SearchIcon";
import ButtonTwo from "@/components/ui/buttons/ButtonTwo";
import BreadCrumb from "@/components/user/BreadCrumb";
import Footer from "@/components/user/Footer";
import Header from "@/components/user/nav/Header";
import Container from "@/containers/Container";
import Link from "next/link";
import { useSelector } from "react-redux";

export default function HelpView() {

    const faqData = useSelector((state) => state.general.faq);
    const companyDetails = useSelector((state) => state.general.companyDetails);

    const breadcrumbItems = [
        { label: 'Company', href: '#' },
        { label: 'Help & Support', href: '#' },
    ];

    return (
        <>

            <GradientBackground>

                <Header />

                <BreadCrumb items={breadcrumbItems} title="How can we support you?" desc="Need assistance? We're here to help! Quickly get answers, report issues, and create a ticket. Our typical dispute resolution time is 1-2 hours. If it takes longer, our representative will keep you updated on your ticket's progress." />

            </GradientBackground>

            <div className="py-8">

                <div className="max-w-xl m-auto mb-10">
                    <div className="hidden mx-auto md:block relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pointer-events-none pl-4">
                            <SearchIcon width={16} height={16} color="#000" />
                        </div>
                        <input type="search" className="form-control pl-10" placeholder="How can we help you today?" />
                    </div>
                </div>

                <Container>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

                        <div className="bg-[#F0F8FF] rounded-2xl p-8 pb-16 relative overflow-hidden">

                            <h2 className="text-xl font-semibold tracking-tight mb-3">Join our community</h2>

                            <p className="text-textColor text-xs w-[80%] mb-7">
                                Everything you need to know about getting started on Regalvest
                            </p>

                            <Link href='/dashboard'> <ButtonTwo className='bg-black'>Get Started</ButtonTwo></Link>

                            <div className="absolute -right-28 md:-right-20 top-40">
                                <img src="/images/about_logo.svg" className="w-80 h-full object-cover" alt="About Logo" />
                            </div>

                        </div>

                        <div className="bg-[#F1EBFF] rounded-2xl p-8 pb-16 relative overflow-hidden">

                            <h2 className="text-xl font-semibold tracking-tight mb-3">Contact Us</h2>

                            <p className="text-textColor text-xs w-[80%] mb-7">
                                Get in touch with us
                            </p>

                            <Link href={`tel:${companyDetails?.phone || ''}`}>
                                <ButtonTwo className="bg-black">
                                    {companyDetails?.phone ? 'Call us now' : 'Phone Unavailable'}
                                </ButtonTwo>
                            </Link>


                            <div className="absolute -right-28 md:-right-20 top-40">
                                <img src="/images/about_logo.svg" className="w-80 h-full object-cover" alt="About Logo" />
                            </div>

                        </div>

                        <div className="bg-[#EDF9F2] rounded-2xl p-8 pb-16 relative overflow-hidden">

                            <h2 className="text-xl font-semibold tracking-tight mb-3">Report an issue</h2>

                            <p className="text-textColor text-xs w-[80%] mb-7">
                                Let us know if you notice anything strange or experience a problem.
                            </p>

                            <Link href={`tel:${companyDetails?.phone || ''}`}>
                                <ButtonTwo className="bg-black">
                                    {companyDetails?.phone ? 'Call us now' : 'Phone Unavailable'}
                                </ButtonTwo>
                            </Link>


                            <div className="absolute -right-28 md:-right-20 top-40">
                                <img src="/images/about_logo.svg" className="w-80 h-full object-cover" alt="About Logo" />
                            </div>

                        </div>

                    </div>

                </Container>

                <div className="shadow py-10 mt-20">

                    <div className="max-w-4xl mx-auto">

                        <Container>

                            <h2 className='text-lg font-bold lg:text-3xl pb-3 tracking-tight mb-10 text-center'>Frequency asked question</h2>

                            <Accordion data={faqData} />

                            {/* <div className="mt-10">
                                <Pagination />
                            </div> */}

                        </Container>

                    </div>

                </div>

            </div>

            <Footer />

        </>
    )
}