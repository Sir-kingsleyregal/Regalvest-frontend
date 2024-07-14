import ButtonTwo from '@/components/ui/buttons/ButtonTwo';
import BreadCrumb from '@/components/user/BreadCrumb'
import Footer from '@/components/user/Footer'
import Header from '@/components/user/nav/Header'
import Container from '@/containers/Container';
import Image from 'next/image';
import React from 'react'
import PlayStore from '@/public/images/play_store.svg'
import AppStore from '@/public/images/app_store.svg'
import GradientBackground from '@/components/GradientBackground';

export default function AboutView() {

    const breadcrumbItems = [
        { label: 'Company', href: '#' },
        { label: 'About Us', href: '#' },
    ];

    return (
        <>

            <GradientBackground>

                <Header />

                <BreadCrumb items={breadcrumbItems} title="Discover a better way to manage your money" desc="Regalvest: Smart finance made easy. Spend, send, save, and more - all in one place." />

            </GradientBackground>

            <div className="bg-white pb-12 pt-8">

                <Container>

                    <div className="flex flex-col items-center justify-center mx-auto lg:justify-between gap-6 sm:w-4/5 lg:w-full lg:flex-row lg:gap-12 gap-y-12 py-12">

                        <div className="relative lg:w-1/2 flex justify-end">
                            <Image src="/images/04.png" alt="stats illustration" width="468" height="605" />
                        </div>

                        <div className="h-full lg:w-1/2">

                            <div className="max-w-2xl">

                                <h3 className="text-2xl sm:text-3xl font-semibold text-black lg:text-4xl pb-5">We're not just reimagining finance.Together we build an ecosystem for everything finance</h3>

                                <p className="text-dark text-xs sm:text-sm lg:leading-7 pb-4">
                                    Lorem ipsum dolor sit amet consectetur. Odio purus sit blandit eget quis lorem est viverra quis. Mattis neque justo adipiscing at massa sit. Sed velit quam non blandit etiam ut urna ultrices. Accumsan sit.
                                </p>

                                <p className="text-dark text-xs sm:text-sm lg:leading-7">
                                    Lorem ipsum dolor sit amet consectetur. Odio purus sit blandit eget quis lorem est viverra quis. Mattis neque justo adipiscing at massa sit. Sed velit quam non blandit etiam ut urna ultrices. Accumsan sit.
                                </p>

                                <ButtonTwo className='bg-black mt-7'>Get Started</ButtonTwo>

                            </div>

                        </div>

                    </div>

                </Container>

            </div>

            <Container width="max-w-5xl">
                <div className="bg-primary rounded-2xl px-10 py-12 text-white relative overflow-hidden">
                    <div className="max-w-md space-y-6">
                        <h3 className="text-xl sm:text-3xl font-semibold lg:text-3xl max-w-sm">
                            Let's simplify all things money
                        </h3>
                        <p className="text-xs sm:text-sm font-light">
                            Our global mission is for every person and business to do all things money — spending, saving, investing, borrowing, managing, and more — in just a few taps.
                        </p>
                        <ButtonTwo className="bg-black">
                            Try Regalvest now
                        </ButtonTwo>
                    </div>
                    <div className="absolute right-0 top-0 bottom-0 hidden lg:block">
                        <img src="/images/about_logo.svg" className="w-full h-full object-cover" alt="About Logo" />
                    </div>
                </div>
            </Container>

            <div className="py-12 my-12" style={{ background: 'linear-gradient(180deg, #F8F8F8 1.36%, #F8F8F8 42.46%, #F4F4F4 82.8%, #EDEDED 86.86%, #ECECEC 91.92%)' }}>

                <Container width='max-w-3xl'>

                    <div className="text-center space-y-4 mx-auto">

                        <h3 className="text-xl sm:text-2xl font-semibold text-black lg:text-3xl tracking-tight">Building a financial platform so seamless and borderless, you'll never need another app</h3>

                        <p className="text-xs sm:w-[85%] mx-auto">Financial matters can be complex and frustrating, whether you're transferring money globally, managing family finances, or growing a business. That's why Regalvest is here - to simplify and streamline your financial journey, turning your goals into reality.</p>

                        <div className="flex items-center justify-center gap-x-2 mt-6">

                            <a href="http://" target="_blank" rel="noopener noreferrer">
                                <Image src={AppStore} width={90} height={34} className='object-fill w-32' />
                            </a>

                            <a href="http://" target="_blank" rel="noopener noreferrer">
                                <Image src={PlayStore} width={90} height={34} className='object-fill w-32' />
                            </a>

                        </div>

                        <Image src='/images/02.png' width={560} height={600} className=' w-96 m-auto' />

                    </div>

                </Container>

            </div>

            <Footer />

        </>
    )
}
