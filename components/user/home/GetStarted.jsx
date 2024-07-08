import Container from '@/containers/Container'
import { ArrowLongDownIcon, ArrowLongRightIcon } from '@heroicons/react/24/outline'
import React from 'react'

const GetStarted = () => {

    return (
        <Container>

            <div className="p-8 sm:p-10 bg-[#1C1C3D] rounded-3xl">

                <div className="max-w-lg m-auto text-center text-white">

                    <h3 className="text-lg font-bold lg:text-3xl pb-3 tracking-tight">Getting started is as easy as 1,2,3</h3>

                    <p className="text-[12px] sm:text-xs text-white/50 text-light">Whether you’re saving it, investing it, or just trying to make the most of it, we’ve got a brilliantly easy way to build wealth.</p>

                </div>

                <div className="max-w-3xl lg:max-w-5xl mx-auto mt-10">

                    <div className="flex flex-col md:flex-row items-center justify-between gap-x-10 gap-y-8 text-white">

                        <div className="inline-flex flex-col items-center text-center space-y-4 sm:w-[70%]">

                            <div className="bg-white/10 p-8 rounded-full"></div>

                            <h2 className='text-sm text-white font-semibold'>Step 1</h2>
                            <p className='text-[11px] sm:text-xs text-white/60'>Access Regalvest on the web or download the “Regalvest” app on GooglePlay Store or the App Store.</p>

                        </div>

                        <ArrowLongRightIcon className='w-20 hidden md:block' />
                        <ArrowLongDownIcon className='h-8 block md:hidden' />



                        <div className="inline-flex flex-col items-center text-center space-y-4 sm:w-[70%]">

                            <div className="bg-white/10 p-8 rounded-full"></div>

                            <h2 className='text-sm text-white font-semibold'>Step 2</h2>
                            <p className='text-[11px] sm:text-xs text-white/60'>Verify your profile, and explore our extensive range of investment and savings options.</p>

                        </div>

                        <ArrowLongRightIcon className='w-20 hidden md:block' />
                        <ArrowLongDownIcon className='h-8 block md:hidden' />

                        <div className="inline-flex flex-col items-center text-center space-y-4 sm:w-[70%]">

                            <div className="bg-white/10 p-8 rounded-full"></div>

                            <h2 className='text-sm text-white font-semibold'>Step 3</h2>
                            <p className='text-[11px] sm:text-xs text-white/60'>Fund your account and Voila! Easily invest in real estate, stocks, cryptos, agriculture, ETFs & more</p>

                        </div>

                    </div>

                </div>

            </div>

        </Container>
    )
}

export default GetStarted