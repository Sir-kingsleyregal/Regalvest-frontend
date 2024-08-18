import Container from '@/containers/Container'
import Image from 'next/image'
import React from 'react'

const Testimonial = () => {
    return (
        <div className="py-16" style={{ background: 'linear-gradient(180deg, #F1EBFF 91.12%, #FFFFFF 100%)' }}>

            <Container>

                <div className="max-w-2xl m-auto text-center space-y-3 mb-12">

                    <h3 className="text-2xl font-semibold text-black lg:text-4xl tracking-tighter">See what our customer’s are saying</h3>

                    <p className="text-xs sm:text-sm font-medium text-textColor">Discover how everyday individuals are harnessing the power of Regalvest to attain remarkable financial freedom and transform their lives</p>

                </div>

                <div className="flex flex-wrap lg:flex-nowrap gap-5 m-auto justify-center">

                    <div className="space-y-4 rounded-md bg-white p-3 sm:p-6 w-full ">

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

                    <div className="space-y-4 rounded-md bg-white p-3 sm:p-6 w-full">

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

                    <div className="space-y-4 rounded-md bg-white p-3 sm:p-6 w-full">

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

                </div>

            </Container>

        </div>
    )
}

export default Testimonial