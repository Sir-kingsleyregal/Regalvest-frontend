import Container from '@/containers/Container';
import Image from 'next/image';
import React, { useRef } from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from 'next/link';

const Testimonial = () => {
    const sliderRef = useRef(null);

    const settings = {
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    infinite: true,
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    initialSlide: 1
                }
            }
        ]
    };

    return (
        <div className="py-16" style={{ background: 'linear-gradient(180deg, #F1EBFF 91.12%, #FFFFFF 100%)' }}>
            <Container>
                <div className="max-w-2xl m-auto text-center space-y-3 mb-12">
                    <h3 className="text-2xl font-semibold text-black lg:text-4xl tracking-tighter">See what our customers are saying</h3>
                    <p className="text-xs sm:text-sm font-medium text-textColor">Discover how everyday individuals are harnessing the power of Regalvest to attain remarkable financial freedom and transform their lives</p>
                </div>

                <div className="relative py-10 2xl:py-12">

                    <div className="absolute inset-0 flex justify-center items-center">
                        <div className="w-full max-w-xl h-64 py-40 opacity-35" style={{
                            background: 'linear-gradient(90deg, #44FF9A -0.55%, #44B0FF 22.86%, #8E48EF 48.36%, #FF6644 73.33%, #EBFF70 99.34%)'
                        }}></div>
                    </div>

                    <Slider ref={sliderRef} {...settings}>

                        <div className="space-y-4 rounded-md bg-white p-5 sm:p-6 w-full">
                            <Image src='/images/star.svg' width={85} height={16} />
                            <p className='text-xs leading-5 text-blue'>“ I love how this Regalvest app allows me to invest in my future with just a few taps on my phone. The investment options are easy to understand, and the returns have been impressive so far. Thank you for making investing so accessible”</p>
                            <div className="flex items-center gap-x-2 pt-4">
                                <img className="h-10 w-10 rounded-full" src="https://astrolus-premium.netlify.app/images/avatars/avatar-3.webp" alt="user avatar" width="400" height="400" loading="lazy" />
                                <div>
                                    <h3 className="text-sm font-semibold text-blue">Leslie Alexander</h3>
                                    <p className="text-[12px] text-gray-600">Freelance React Developer</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 rounded-md bg-white p-5 sm:p-6 w-full">
                            <Image src='/images/star.svg' width={85} height={16} />
                            <p className='text-xs leading-5 text-blue'>“ I love how this Regalvest app allows me to invest in my future with just a few taps on my phone. The investment options are easy to understand, and the returns have been impressive so far. Thank you for making investing so accessible”</p>
                            <div className="flex items-center gap-x-2 pt-4">
                                <img className="h-10 w-10 rounded-full" src="https://astrolus-premium.netlify.app/images/avatars/avatar-3.webp" alt="user avatar" width="400" height="400" loading="lazy" />
                                <div>
                                    <h3 className="text-sm font-semibold text-blue">Leslie Alexander</h3>
                                    <p className="text-[12px] text-gray-600">Freelance React Developer</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 rounded-md bg-white p-5 sm:p-6 w-full">
                            <Image src='/images/star.svg' width={85} height={16} />
                            <p className='text-xs leading-5 text-blue'>“ I love how this Regalvest app allows me to invest in my future with just a few taps on my phone. The investment options are easy to understand, and the returns have been impressive so far. Thank you for making investing so accessible”</p>
                            <div className="flex items-center gap-x-2 pt-4">
                                <img className="h-10 w-10 rounded-full" src="https://astrolus-premium.netlify.app/images/avatars/avatar-3.webp" alt="user avatar" width="400" height="400" loading="lazy" />
                                <div>
                                    <h3 className="text-sm font-semibold text-blue">Leslie Alexander</h3>
                                    <p className="text-[12px] text-gray-600">Freelance React Developer</p>
                                </div>
                            </div>
                        </div>

                    </Slider>

                </div>

                {/* CUSTOM CONTROLS */}
                <div className="flex items-center justify-center gap-x-8 mt-10">

                    <Link href='javascript:void(0)'
                        className="bg-primary rounded-full p-3 cursor-pointer"
                        onClick={() => sliderRef.current.slickPrev()}>
                        <svg className='w-6 h-6' width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M19.8265 12H3.13086" stroke="white" strokeWidth="2" />
                            <path d="M3.13086 12C7.74123 12 11.4787 15.9073 11.4787 20.7273" stroke="white" strokeWidth="2" />
                            <path d="M3.13086 11.9997C7.74124 11.9997 11.4787 8.0924 11.4787 3.27246" stroke="white" strokeWidth="2" />
                        </svg>
                    </Link>

                    <Link href='javascript:void(0)'
                        className="bg-primary rounded-full p-3 cursor-pointer"
                        onClick={() => sliderRef.current.slickNext()}>
                        <svg className='w-6 h-6 rotate-180' width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M19.8265 12H3.13086" stroke="white" strokeWidth="2" />
                            <path d="M3.13086 12C7.74123 12 11.4787 15.9073 11.4787 20.7273" stroke="white" strokeWidth="2" />
                            <path d="M3.13086 11.9997C7.74124 11.9997 11.4787 8.0924 11.4787 3.27246" stroke="white" strokeWidth="2" />
                        </svg>
                    </Link>
                </div>

            </Container>
        </div>
    );
};

export default Testimonial;
