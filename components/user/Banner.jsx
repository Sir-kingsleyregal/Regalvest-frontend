import React from 'react'
import Container from '@/containers/Container';
import Image from 'next/image';
import PlayStore from '@/public/images/dashboard/play_store.svg'
import AppStore from '@/public/images/dashboard/app_store.svg'
import ArrayLine from '@/public/images/lines_banner.svg'


const Banner = () => {
    return (
        <div class="relative overflow-hidden bg-grayColor lg:overflow-auto pb-10">

            <Container>

                <div class="relative z-10">

                    <div class="lg:flex lg:items-center space-y-8 pt-14 sm:pt-20 lg:pt-16 xl:pt-10">

                        <div class="text-center m-auto lg:text-left lg:w-1/2">

                            <h1 class="text-4xl sm:text-5xl font-medium xl:text-[55px] sm:leading-[62px]">Modern way that makes running your business easier</h1>

                            <div className="mt-7 space-y-4 text-left">

                                <div className="flex items-start gap-x-2 white">

                                    <div className="bg-white h-5 w-5 rounded-full flex items-center justify-center">

                                        <svg className='w-2.5 h-2.5' viewBox="0 0 11 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M10.5266 0.303807C10.4594 0.236009 10.3794 0.182197 10.2912 0.145474C10.2031 0.10875 10.1085 0.0898438 10.0131 0.0898438C9.91757 0.0898438 9.82302 0.10875 9.73488 0.145474C9.64673 0.182197 9.56673 0.236009 9.49949 0.303807L4.11058 5.69994L1.84652 3.42865C1.7767 3.3612 1.69429 3.30817 1.60397 3.27258C1.51366 3.23699 1.41722 3.21953 1.32016 3.22121C1.2231 3.22289 1.12733 3.24367 1.0383 3.28237C0.949271 3.32106 0.868736 3.37691 0.801293 3.44673C0.73385 3.51655 0.680819 3.59897 0.645227 3.68928C0.609636 3.77959 0.592181 3.87603 0.593861 3.97309C0.59554 4.07015 0.61632 4.16593 0.655014 4.25495C0.693708 4.34398 0.749559 4.42452 0.819377 4.49196L3.59701 7.26959C3.66426 7.33739 3.74426 7.3912 3.8324 7.42793C3.92055 7.46465 4.01509 7.48356 4.11058 7.48356C4.20607 7.48356 4.30062 7.46465 4.38877 7.42793C4.47691 7.3912 4.55691 7.33739 4.62416 7.26959L10.5266 1.36712C10.6001 1.29939 10.6586 1.21718 10.6987 1.12567C10.7388 1.03417 10.7595 0.935359 10.7595 0.835464C10.7595 0.735569 10.7388 0.636757 10.6987 0.545254C10.6586 0.453752 10.6001 0.371543 10.5266 0.303807Z" fill="#12141D" />
                                        </svg>

                                    </div>
                                    <p className="text-sm tracking-tight">Simply and easily RegalVest allows you to send and receive money and more</p>

                                </div>

                                <div className="flex items-start gap-x-2">

                                    <div className="bg-white h-5 w-5 rounded-full flex items-center justify-center">

                                        <svg className='w-2.5 h-2.5' viewBox="0 0 11 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M10.5266 0.303807C10.4594 0.236009 10.3794 0.182197 10.2912 0.145474C10.2031 0.10875 10.1085 0.0898438 10.0131 0.0898438C9.91757 0.0898438 9.82302 0.10875 9.73488 0.145474C9.64673 0.182197 9.56673 0.236009 9.49949 0.303807L4.11058 5.69994L1.84652 3.42865C1.7767 3.3612 1.69429 3.30817 1.60397 3.27258C1.51366 3.23699 1.41722 3.21953 1.32016 3.22121C1.2231 3.22289 1.12733 3.24367 1.0383 3.28237C0.949271 3.32106 0.868736 3.37691 0.801293 3.44673C0.73385 3.51655 0.680819 3.59897 0.645227 3.68928C0.609636 3.77959 0.592181 3.87603 0.593861 3.97309C0.59554 4.07015 0.61632 4.16593 0.655014 4.25495C0.693708 4.34398 0.749559 4.42452 0.819377 4.49196L3.59701 7.26959C3.66426 7.33739 3.74426 7.3912 3.8324 7.42793C3.92055 7.46465 4.01509 7.48356 4.11058 7.48356C4.20607 7.48356 4.30062 7.46465 4.38877 7.42793C4.47691 7.3912 4.55691 7.33739 4.62416 7.26959L10.5266 1.36712C10.6001 1.29939 10.6586 1.21718 10.6987 1.12567C10.7388 1.03417 10.7595 0.935359 10.7595 0.835464C10.7595 0.735569 10.7388 0.636757 10.6987 0.545254C10.6586 0.453752 10.6001 0.371543 10.5266 0.303807Z" fill="#12141D" />
                                        </svg>

                                    </div>
                                    <p className="text-sm tracking-tight">Manage your finances all in one convenient location.</p>

                                </div>

                            </div>

                            <div className="flex items-center justify-center lg:justify-start gap-x-2 mt-8">

                                <a href="http://" target="_blank" rel="noopener noreferrer">
                                    <Image src={PlayStore} width={90} height={34} className='object-fill w-36 sm:w-40' />
                                </a>

                                <a href="http://" target="_blank" rel="noopener noreferrer">
                                    <Image src={AppStore} width={90} height={34} className='object-fill w-36 sm:w-40' />
                                </a>

                            </div>

                        </div>

                        <div class="w-full lg:w-1/2">
                            <Image class="h-full object-cover w-full" src="/images/hero.svg" alt="app screenshot" width="627" height="614" />
                        </div>

                    </div>

                </div>

            </Container>

            <div className="absolute -bottom-10 right-0 left-0">
                <Image src={ArrayLine} width={1440} height={128} className='w-full' />
            </div>

        </div>
    )
}

export default Banner