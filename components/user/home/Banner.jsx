import React from 'react'
import Container from '@/containers/Container';
import Image from 'next/image';
import PlayStore from '@/public/images/play_store.svg'
import AppStore from '@/public/images/app_store.svg'
import ArrayLine from '@/public/images/lines_banner.svg'


const Banner = () => {
    return (
        <div class="relative bg-grayColor pb-24 md:pb-32">

            <Container>

                <div class="relative z-10">

                    <div class="lg:flex lg:items-center space-y-8 pt-10 sm:pt-12 lg:pt-5 xl:pt-0 2xl:pt-10">

                        <div class="lg:w-1/2">

                            <h1 class="text-3xl sm:text-5xl font-bold xl:text-[55px] sm:leading-[62px] tracking-tight">Regalvest Universe, {' '} <span className='text-black/60'>Empowering access </span> {' '}
                                digital and tangible assets</h1>

                            <div className="mt-7 sm:w-[80%]">

                                <p className="text-sm text-textColor leading-6">Regalvest is shaping a new lifestyles with a focus on revolutionising real estate and digital assets trading using sustainable methods.</p>

                            </div>

                            <div className="flex items-center justify-start gap-x-2 mt-8">

                                <a href="http://" target="_blank" rel="noopener noreferrer">
                                    <Image src={AppStore} width={90} height={34} className='object-fill w-36 sm:w-44' />
                                </a>

                                <a href="http://" target="_blank" rel="noopener noreferrer">
                                    <Image src={PlayStore} width={90} height={34} className='object-fill w-36 sm:w-44' />
                                </a>

                            </div>

                        </div>

                        <div class="w-full lg:w-1/2">
                            <Image class="h-full object-cover w-full" src="/images/hero.svg" alt="app screenshot" width="627" height="614" />
                        </div>

                    </div>

                </div>

            </Container>

            <div className="absolute bottom-0 right-0 left-0">
                <Image src={ArrayLine} width={1440} height={128} className='w-full' />
            </div>

        </div>
    )
}

export default Banner