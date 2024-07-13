'use client'
import Banner from '@/components/user/home/Banner';
import Header from '@/components/user/nav/Header';
import Container from '@/containers/Container';
import { PaperAirplaneIcon, WalletIcon, GlobeAltIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircleIcon as CheckCircleIcon2 } from '@heroicons/react/24/outline';
import assets from '@/jsons/assets'
import features from '@/jsons/features'
import { EachElement } from '@/utils/Each';
import Footer from '@/components/user/Footer';
import ListIcon from '@/components/icons/ListIcon';
import ButtonTwo from '@/components/ui/buttons/ButtonTwo';
import GetStarted from '@/components/user/home/GetStarted';
import ShopOnline from '@/components/user/home/ShopOnline';
import GradientBackground from '@/components/GradientBackground';

export default function HomeView() {

    return (
        <>

            <GradientBackground>

                <Header />

                <Banner />

            </GradientBackground>

            <div className="bg-blue py-10">

                <Container>

                    <div className="flex items-center justify-center lg:justify-between flex-wrap lg:flex-nowrap gap-8 text-white">

                        <div className="flex gap-x-3 items-center">
                            <div className="bg-black rounded-full p-3 flex items-center justify-center">
                                <PaperAirplaneIcon className='w-6 h-6 sm:w-7 sm:h-7' />
                            </div>
                            <p className="text-xs leading-5">Developed with the highest <br /> care. Always updated.</p>
                        </div>

                        <div className="flex gap-x-3 items-center">
                            <div className="bg-black rounded-full p-3 flex items-center justify-center">
                                <GlobeAltIcon className='w-6 h-6 sm:w-7 sm:h-7' />
                            </div>
                            <p className="text-xs leading-5">Get free goodies from all over  <br /> the world after purchase</p>
                        </div>

                        <div className="flex gap-x-3 items-center">
                            <div className="bg-black rounded-full p-3 flex items-center justify-center">
                                <WalletIcon className='w-6 h-6 sm:w-7 sm:h-7' />
                            </div>
                            <p className="text-xs leading-5">Save up to 10% of every <br /> purchase you made</p>
                        </div>

                    </div>

                </Container>

            </div>

            {/* INVEST */}
            <div className="bg-white">

                <Container>

                    <div className="flex flex-col items-center justify-center mx-auto lg:mx-0 lg:justify-between gap-6 sm:w-4/5 lg:w-full lg:flex-row lg:gap-32 py-12">

                        <div className="relative lg:w-[50%[">
                            <Image className="" src="/images/01.svg" alt="stats illustration" width="652" height="463" />
                        </div>

                        <div className="h-full lg:w-[40%]">

                            <h3 className="text-2xl font-bold text-black lg:text-4xl pb-5 tracking-tight">Choose from a variety of investment solutions</h3>

                            <p className="text-dark text-xs sm:text-sm lg:leading-5 mb-4">
                                Explore a wide range of investment opportunities tailored to your financial goals and risk tolerance, helping you grow your wealth with confidence.
                            </p>

                            <div className="flex items-center gap-x-3 mb-6 tracking-tight flex-wrap">

                                <div className="flex items-center gap-x-2">
                                    <ListIcon color="#42BD53" />
                                    <p className="text-xs text-textColor">Real Estate</p>
                                </div>

                                <div className="flex items-center gap-x-2">
                                    <ListIcon color="#42BD53" />
                                    <p className="text-xs text-textColor">Agriculture</p>
                                </div>

                                <div className="flex items-center gap-x-2">
                                    <ListIcon color="#42BD53" />
                                    <p className="text-xs text-textColor">Crypto</p>
                                </div>

                                <div className="flex items-center gap-x-2">
                                    <ListIcon color="#42BD53" />
                                    <p className="text-xs text-textColor">Stock</p>
                                </div>

                            </div>

                            <Link href="/auth/signup">
                                <ButtonTwo className='bg-black'>
                                    Try Regalvest now
                                </ButtonTwo>
                            </Link>


                        </div>

                    </div>

                </Container>

            </div>

            {/* PERFECT TRADE */}
            <div style={{ background: 'linear-gradient(180deg, #F5F5F5 0%, #F3F3F3 35.33%, #F3F3F3 52.73%, #EDEDED 73.47%, #EFEFEF 97.61%)' }}>

                <Container>

                    <div className="flex flex-col items-center justify-center mx-auto lg:mx-0 lg:justify-between gap-6 sm:w-4/5 lg:w-full lg:flex-row lg:gap-32 py-12">

                        <div className="h-full lg:w-[40%]">

                            <h3 className="text-2xl font-bold text-black lg:text-4xl pb-5 tracking-tight">Find the perfect trade solution to match your needs</h3>

                            <p className="text-dark text-xs sm:text-sm lg:leading-5 mb-4">
                                Select from a diverse range of trade solutions, designed to help you navigate the markets with confidence and achieve your trading objectives.
                            </p>

                            <div className="flex items-center gap-x-3 mb-6 tracking-tight flex-wrap">

                                <div className="flex items-center gap-x-2">
                                    <ListIcon color="#2F80ED" />
                                    <p className="text-xs text-textColor">Buy & Sell asset</p>
                                </div>

                                <div className="flex items-center gap-x-2">
                                    <ListIcon color="#2F80ED" />
                                    <p className="text-xs text-textColor">Swap coin</p>
                                </div>

                                <div className="flex items-center gap-x-2">
                                    <ListIcon color="#2F80ED" />
                                    <p className="text-xs text-textColor">Lending</p>
                                </div>

                                <div className="flex items-center gap-x-2">
                                    <ListIcon color="#2F80ED" />
                                    <p className="text-xs text-textColor">Gift Cards</p>
                                </div>

                                <div className="flex items-center gap-x-2">
                                    <ListIcon color="#2F80ED" />
                                    <p className="text-xs text-textColor">P2P</p>
                                </div>

                                <div className="flex items-center gap-x-2">
                                    <ListIcon color="#2F80ED" />
                                    <p className="text-xs text-textColor">Stalking</p>
                                </div>

                            </div>

                            <Link href="/auth/signup">
                                <ButtonTwo className='bg-black'>
                                    Try Regalvest now
                                </ButtonTwo>
                            </Link>


                        </div>

                        <div className="relative lg:w-[40%[">
                            <Image className="" src="/images/02.png" alt="stats illustration" width="500" height="500" />
                        </div>

                    </div>

                </Container>

            </div>

            {/* SAVE */}
            <div className="bg-white">

                <Container>

                    <div className="flex flex-col items-center justify-center mx-auto lg:mx-0 lg:justify-between gap-6 sm:w-4/5 lg:w-full lg:flex-row lg:gap-32 py-12">

                        <div className="relative lg:w-[50%[">
                            <Image className="" src="/images/03.svg" alt="stats illustration" width="652" height="463" />
                        </div>

                        <div className="h-full lg:w-[40%]">

                            <h3 className="text-2xl font-bold text-black lg:text-4xl pb-5 tracking-tight">Save smarter, faster,
                                and more efficiently</h3>

                            <p className="text-dark text-xs sm:text-sm lg:leading-5 mb-4">
                                We provide a range of savings solutions to suit your unique needs, helping you achieve your financial goals.
                            </p>

                            <div className="flex items-center gap-x-3 mb-6 tracking-tight flex-wrap">

                                <div className="flex items-center gap-x-2">
                                    <ListIcon color="#8E48EF" />
                                    <p className="text-xs text-textColor">Cash</p>
                                </div>

                                <div className="flex items-center gap-x-2">
                                    <ListIcon color="#8E48EF" />
                                    <p className="text-xs text-textColor">Rvest Vault</p>
                                </div>

                                <div className="flex items-center gap-x-2">
                                    <ListIcon color="#8E48EF" />
                                    <p className="text-xs text-textColor">R-Save</p>
                                </div>

                                <div className="flex items-center gap-x-2">
                                    <ListIcon color="#8E48EF" />
                                    <p className="text-xs text-textColor">Regal-Grow</p>
                                </div>

                                <div className="flex items-center gap-x-2">
                                    <ListIcon color="#8E48EF" />
                                    <p className="text-xs text-textColor">Roll Dollar</p>
                                </div>

                            </div>

                            <Link href="/auth/signup">
                                <ButtonTwo className='bg-black'>
                                    Try Regalvest now
                                </ButtonTwo>
                            </Link>


                        </div>

                    </div>

                </Container>

            </div>

            {/* GET STARTED */}
            <GetStarted />

            {/* DO MORE */}
            <div className="bg-white">

                <Container>

                    <div className="flex flex-col items-center justify-center mx-auto lg:mx-0 lg:justify-between gap-6 sm:w-4/5 lg:w-full lg:flex-row lg:gap-12 gap-y-12 py-12">

                        <div className="relative lg:w-[30%">
                            <Image className="w-full" src="/images/04.png" alt="stats illustration" width="420" height="624" />
                        </div>

                        <div className="h-full lg:w-[60%]">

                            <div className="max-w-2xl">

                                <p className="text-sm font-medium text-primary pb-5">ABOUT REGALVEST</p>

                                <h3 className="text-2xl sm:text-3xl font-semibold text-black lg:text-5xl pb-5 tracking-tight">Do more with your <br /> money with RegalVest</h3>

                                <p className="text-dark text-xs sm:text-sm lg:leading-7">
                                    Whether you’re saving it, investing it, or just trying to make the most of it, we’ve got a brilliantly easy way to build wealth.
                                </p>

                                {/* ASSETS */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-8">

                                    <EachElement of={assets} render={(item, index) => (
                                        <div className="bg-[#F6F7F9] p-3 rounded-lg">
                                            <div className="flex gap-x-2 items-start tracking-tight">
                                                <CheckCircleIcon2 className='w-5 h-5 text-primary' />
                                                <div className="flex-1">
                                                    <h2 className="text-sm font-semibold pb-0.5"> {item.name} </h2>
                                                    <p className="text-xs text-dark font-medium"> {item.des} </p>
                                                </div>
                                            </div>
                                        </div>
                                    )} />

                                </div>

                            </div>

                        </div>

                    </div>

                </Container>

            </div>

            {/* FEATURES */}
            <div className="bg-white py-12">

                <Container>

                    <div className="max-w-4xl m-auto text-center space-y-5">

                        <p className="text-sm font-medium text-primary">EXPLORE FEATURES</p>

                        <h3 className="text-2xl sm:text-3xl font-semibold text-black lg:text-4xl tracking-tight">Explore our library of courses, articles, and resources
                            to improve your financial literacy and stay ahead.</h3>

                        <p className="text-sm text-dark max-w-xl m-auto">
                            Whether you’re saving it, investing it, or just trying to make the most of it, we’ve got a brilliantly easy way to build wealth.
                        </p>

                    </div>

                    <div className="max-w-5xl mx-auto pt-12">

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">

                            <EachElement of={features} render={(item, index) => (
                                <div className="bg-[#F6F7F9] p-3 rounded-lg">
                                    <div className="flex gap-x-2 items-start tracking-tight">
                                        <CheckCircleIcon2 className='w-5 h-5 text-primary' />
                                        <div className="flex-1">
                                            <h2 className="text-sm font-semibold pb-1"> {item.name} </h2>
                                            <p className="text-xs text-dark font-medium"> {item.des} </p>
                                        </div>
                                    </div>
                                </div>
                            )} />

                        </div>

                    </div>

                </Container>

            </div>

            <div className="py-16" style={{ background: 'linear-gradient(180deg, #F1EBFF 91.12%, #FFFFFF 100%)' }}>

                <Container>

                    <div className="max-w-2xl m-auto text-center space-y-3 mb-12">

                        <h3 className="text-2xl font-semibold text-black lg:text-4xl tracking-tighter">See what our customer’s are saying</h3>

                        <p className="text-xs sm:text-sm font-medium text-textColor">Discover how everyday individuals are harnessing the power of Regalvest to attain remarkable financial freedom and transform their lives</p>

                    </div>

                    <div className="flex flex-wrap lg:flex-nowrap gap-5 m-auto justify-center">

                        <div className="space-y-4 rounded-md bg-white p-6 sm:p-10 w-full ">

                            <Image src='/images/star.svg' width={85} height={16} />

                            <p className='text-xs 2xl:text-sm leading-5 md:leading-6 text-blue'>“ I love how this Regalvest app allows me to invest in my future with just a few taps on my phone. The investment options are easy to understand, and the returns have been impressive so far. Thank you for making investing so accessible”</p>

                            <div className="flex items-center gap-x-2 pt-4">

                                <img className="h-10 w-10 rounded-full" src="https://astrolus-premium.netlify.app/images/avatars/avatar-3.webp" alt="user avatar" width="400" height="400" loading="lazy" />

                                <div>
                                    <h3 className="text-sm font-medium text-blue">Leslie Alexander</h3>
                                    <p className="text-[12px] text-gray-600">Freelance React Developer</p>
                                </div>

                            </div>

                        </div>

                        <div className="space-y-4 rounded-md bg-white p-6 sm:p-10 w-full">

                            <Image src='/images/star.svg' width={85} height={16} />

                            <p className='text-xs 2xl:text-sm leading-5 md:leading-6 text-blue'>“ I love how this Regalvest app allows me to invest in my future with just a few taps on my phone. The investment options are easy to understand, and the returns have been impressive so far. Thank you for making investing so accessible”</p>

                            <div className="flex items-center gap-x-2 pt-4">

                                <img className="h-10 w-10 rounded-full" src="https://astrolus-premium.netlify.app/images/avatars/avatar-3.webp" alt="user avatar" width="400" height="400" loading="lazy" />

                                <div>
                                    <h3 className="text-sm font-medium text-blue">Leslie Alexander</h3>
                                    <p className="text-[12px] text-gray-600">Freelance React Developer</p>
                                </div>

                            </div>

                        </div>

                    </div>

                </Container>

            </div>

            <ShopOnline />

            <Footer />

        </>
    );

}
