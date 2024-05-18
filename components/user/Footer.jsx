import Container from '@/containers/Container'
import React from 'react'
import PlayStore from '@/public/images/dashboard/play_store.svg'
import AppStore from '@/public/images/dashboard/app_store.svg'
import Image from 'next/image'

const Footer = () => {
  return (
    <Container>

      <div className="py-10">

        <div className="bg-primary p-8 sm:p-12 rounded-t-3xl">

          <div className="flex items-start flex-wrap lg:flex-nowrap justify-between">

            <div className="space-y-3 mb-5 lg:mb-0">
              <h2 className='text-2xl font-medium text-white sm:text-4xl tracking-tight max-w-sm'>Get the RegalVest mobile app</h2>
              <p className="text-xs text-white">With RegalVest, you can access your account anywhere anytime for balance and much more</p>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-x-2">

              <a href="http://" target="_blank" rel="noopener noreferrer">
                <Image src={PlayStore} width={90} height={34} className='object-fill w-32 sm:w-40' />
              </a>

              <a href="http://" target="_blank" rel="noopener noreferrer">
                <Image src={AppStore} width={90} height={34} className='object-fill w-32 sm:w-40' />
              </a>

            </div>

          </div>

        </div>

        <div className="bg-[#1C1C3D] p-8 sm:p-12 rounded-b-3xl"></div>


      </div>

    </Container>
  )
}

export default Footer