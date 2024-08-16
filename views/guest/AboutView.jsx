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
import Link from 'next/link';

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

                                <h3 className="text-2xl sm:text-3xl font-semibold text-black lg:text-4xl pb-5">We're creating a comprehensive ecosystem for all your financial needs, together.</h3>

                                <p className="text-dark text-xs sm:text-sm lg:leading-7 pb-4">
                                    Regalvest is a game-changing multi-asset platform transforming trading and payments while redefining saving and investment practices.
                                </p>

                                <p className="text-dark text-xs sm:text-sm lg:leading-7 pb-4">
                                    With an array of unique services, our platform simplifies financial transactions, digital currency trading, global payments, utility bill settlements, international money transfers, savings, and investment opportunities across diverse sectors.
                                </p>

                                <p className="text-dark text-xs sm:text-sm lg:leading-7">
                                    Our user-friendly, trade-everything platform empowers you to invest in real estate, stocks & ETFs, agriculture and  cryptos you want — Invest your way, anytime, anywhere!
                                </p>

                                <Link href='/dashboard'>
                                    <ButtonTwo className='bg-black mt-7'>Get Started</ButtonTwo>
                                </Link>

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

                        <p className="text-xs sm:text-sm font-light pb-5">
                            So, we’re building a platform without digital walls and complex barriers. A platform that empowers you to see new possibilities for your money - and helps make them a reality.
                        </p>

                        <Link href='/dashboard'>
                            <ButtonTwo className="bg-black">
                                Try Regalvest now
                            </ButtonTwo>
                        </Link>

                    </div>
                    <div className="absolute right-0 top-0 bottom-0 hidden lg:block">
                        <img src="/images/about_logo.svg" className="w-full h-full object-cover" alt="About Logo" />
                    </div>
                </div>
            </Container>

            <div className="my-12 relative" style={{ background: 'linear-gradient(180deg, #F8F8F8 1.36%, #F8F8F8 42.46%, #F4F4F4 82.8%, #EDEDED 86.86%, #ECECEC 91.92%)' }}>

                <Container width='max-w-3xl'>

                    <div className="text-center space-y-4 mx-auto py-12 relative z-50">

                        <h3 className="text-xl sm:text-2xl font-semibold text-black lg:text-3xl tracking-tight">We’re changing the way the world views investing</h3>

                        <p className="text-xs sm:text-sm sm:w-[85%] mx-auto leading-6">Our goal has been to revolutionize investing by creating simple, user-friendly financial products for everyone. With cutting-edge and a seamless user experience, we empower both first-time investors and seasoned experts to invest in what they believe in with confidence.</p>

                        <div className="flex items-center justify-center gap-x-2 mt-6">

                            <a href="http://" target="_blank" rel="noopener noreferrer">
                                <Image src={AppStore} width={90} height={34} className='object-fill w-32' />
                            </a>

                            <a href="http://" target="_blank" rel="noopener noreferrer">
                                <Image src={PlayStore} width={90} height={34} className='object-fill w-32' />
                            </a>

                        </div>

                        <Image src='/images/02.png' width={560} height={600} className='md:w-96 w-[30rem] m-auto' />


                    </div>

                </Container>

                <img className='absolute top-0 right-0 w-16 sm:w-24 lg:w-auto' src="/images/cloud/01.svg" alt="" />

                {/* BRICK ONE */}
                <img src="/images/brick_1.svg" alt="Brick One" className='absolute right-0 top-60' />
                <img src="/images/brick_2.svg" alt="Brick Two" className='absolute left-0 bottom-20 sm:top-10' />

            </div>

            <Footer />

        </>
    )
}
