'use client'
import GradientBackground from "@/components/GradientBackground";
import SearchIcon from "@/components/icons/SearchIcon";
import Footer from "@/components/user/Footer";
import Header from "@/components/user/nav/Header";
import Container from "@/containers/Container";
import Image from "next/image";
import { useState } from "react";
import { EachElement } from "@/utils/Each";
import blogs from '@/jsons/blog'
import NewsCard from "@/components/user/news/NewsCard";

export default function LearnView() {

    const statuses = [
        { name: 'All Categories', value: 'all' },
        { name: 'Cryptocurrency', value: 'cypto' },
        { name: 'Investment', value: 'investment' },
        { name: 'Savings', value: 'savings' },
        { name: 'Webinars', value: 'webinars' }
    ];
    const [activeTab, setActiveTab] = useState(statuses[0].value);

    const handleTabClick = (status) => {
        setActiveTab(status);
    };

    return (

        <>

            <GradientBackground>

                <Header />

                <Container width="max-w-5xl">

                    <div className="mx-auto text-center py-10">

                        <h1 class="text-3xl sm:text-4xl font-bold xl:text-5xl sm:leading-9 tracking-tight">Regalvest Universe, {' '} <span className='text-black/60'>Empowering access </span> {' '}
                            digital and tangible assets</h1>

                        <p className="text-xs sm:text-sm text-textColor pt-5 tracking-tight">Regalvest is shaping a new lifestyles with a focus on revolutionising real estate and digital assets trading using sustainable methods.</p>

                        <div className="relative mt-10 bg-primary/5 border-primary/10 rounded-xl p-3 m-auto flex items-center justify-center">

                            <Image src='/images/learn.png' width={1000} height={500} alt="Learn" className="rounded-xl h-full w-full" />

                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="flex items-center justify-center w-12 h-12 bg-pirmary/rounded-full">
                                    <svg width="11" height="14" viewBox="0 0 11 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M3.23492 12.8405C2.0319 13.7196 0.339844 12.8604 0.339844 11.3704V1.9651C0.339844 0.475097 2.0319 -0.384105 3.23492 0.495024L9.6701 5.19766C10.6654 5.92501 10.6654 7.41047 9.6701 8.13782L3.23492 12.8405Z" fill="#18181B" />
                                    </svg>
                                </div>
                            </div>

                        </div>


                    </div>

                </Container>

            </GradientBackground>

            <Container width="max-w-5xl">

                <div className="py-12 text-center">

                    <h2 className="text-primary text-sm mb-5 uppercase">Use cases</h2>

                    <h2 className="text-base sm:text-xl md:text-2xl font-semibold text-center tracking-tight">Comprehensive guides and in-depth information for understanding the intricacies of  fiat currency and the word of cryptocurrency</h2>

                    <div className="max-w-xl m-auto mt-5 space-y-6">

                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 flex items-center pointer-events-none pl-4">
                                <SearchIcon width={16} height={16} color="#000" />
                            </div>
                            <input
                                type="search"
                                className="form-control pl-10 rounded-xl border-primary/20 border-2 w-full"
                                placeholder="Search"
                            />
                        </div>

                        <div className="bg-white border text-center border-[#E9ECF6] p-1.5 rounded-lg w-full">
                            <div className="flex flex-wrap items-center space-x-1">
                                {statuses.map((status) => (
                                    <div
                                        key={status.value}
                                        className={`cursor-pointer text-[12px] flex-1 ${activeTab === status.value
                                            ? 'bg-[#E0E5F2] text-primary font-semibold rounded-lg px-2'
                                            : 'bg-white text-black'
                                            } px-2 py-2.5 transition-all duration-300 font-medium tracking-tight`}
                                        onClick={() => handleTabClick(status.value)}
                                    >
                                        {status.name.charAt(0).toUpperCase() + status.name.slice(1)}
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>


                </div>

            </Container>

            <div className="mt-8">

                {/* RECENT POSTS */}

                <Container>

                    <div className="bg-white">

                        <h2 className="text-lg mb-6 font-semibold tracking-tight">Recet Posts</h2>

                        <div className="grid sm:grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-3 xl:grid-cols-4 mb-10">

                            <EachElement of={blogs} render={(item, index) => (
                                <NewsCard item={item} />
                            )} />

                        </div>

                    </div>

                </Container>

                <GradientBackground>

                    <div className="py-8">

                        <Container>

                            {/* WEBINARS */}
                            <div className="mb-10 border-b">
                                <h2 className="text-lg mb-6 font-semibold tracking-tight">Webinars</h2>

                                <div className="grid sm:grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-3 xl:grid-cols-4 mb-10">

                                    <EachElement of={blogs} render={(item, index) => (
                                        <NewsCard item={item} />
                                    )} />

                                </div>
                            </div>

                            {/* STOCK AND CRYPTO */}
                            <div className="">
                                <h2 className="text-lg mb-6 font-semibold tracking-tight">Cryptocurrency and Stocks</h2>

                                <div className="grid sm:grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-3 xl:grid-cols-4 mb-10">

                                    <EachElement of={blogs} render={(item, index) => (
                                        <NewsCard item={item} />
                                    )} />

                                </div>
                            </div>

                        </Container>

                    </div>

                </GradientBackground>

            </div>


            <Footer />

        </>

    )

}