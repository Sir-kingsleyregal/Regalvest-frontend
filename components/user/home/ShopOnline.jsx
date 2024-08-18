import Container from '@/containers/Container'
import React from 'react'
import ButtonTwo from '../../ui/buttons/ButtonTwo'
import Image from 'next/image'
import Link from 'next/link'

const ShopOnline = () => {

    return (
        <div className="py-10 relative">

            <Container>

                <div className="max-w-2xl m-auto text-center space-y-5 flex flex-col justify-center items-center mb-6">

                    <h3 className="text-2xl sm:text-3xl font-semibold text-black lg:text-4xl tracking-tight">Shop online with confidence using your virtual card, accessible in one click.</h3>

                    <p className="text-sm text-dark">
                        Instantly generate a virtual card for online transactions, allowing you to shop safely and securely. Access your card details, expiration date, and security code in one convenient place.
                    </p>

                    <Link href='#'>
                        <ButtonTwo className='bg-black'>Coming Soon</ButtonTwo>
                    </Link>

                </div>

                <div className="max-w-3xl lg:max-w-5xl m-auto relative">

                    <Image src='/images/grouped_card.svg' width={500} height={300} className='w-auto' />

                    {/* <div className="">
                        <Image src='/images/card_1.svg' width={500} height={300} className=' w-72 sm:w-[32rem] lg:w-auto' />
                    </div>

                    <div className="relative flex justify-end -mt-16 md:absolute md:-bottom-10 md:right-0 lg:right-8 2xl:right-0">
                        <Image src='/images/card_2.svg' width={450} height={280} className=' w-64 sm:w-[24rem] lg:w-auto' />
                    </div> */}

                </div>

            </Container>

        </div>
    )
}

export default ShopOnline