import Container from '@/containers/Container'
import React from 'react'
import PlayStore from '@/public/images/play_store.svg'
import AppStore from '@/public/images/app_store.svg'
import Image from 'next/image'
import Link from 'next/link'
import { EnvelopeOpenIcon } from '@heroicons/react/24/outline'
import { ArrowLongRightIcon } from '@heroicons/react/24/solid'

const Footer = () => {
  return (
    <Container>

      <div className="py-7">

        <div className="bg-[#1C1C3D] p-6 sm:p-12 rounded-t-3xl border-b border-white/20">

          <div className="flex items-start flex-wrap lg:flex-nowrap justify-between space-y-6">

            <div className="lg:mb-0 max-w-md">

              <h2 className='text-2xl font-medium text-white sm:text-3xl tracking-tighter'>Download the Regalvest app to start your savings, <span className='text-white/70'>trading & investing journey now.</span> </h2>

              <div className="flex items-center gap-x-2 mt-6">

                <a href="http://" target="_blank" rel="noopener noreferrer">
                  <Image src={AppStore} width={90} height={34} className='object-fill w-32 sm:w-40' />
                </a>

                <a href="http://" target="_blank" rel="noopener noreferrer">
                  <Image src={PlayStore} width={90} height={34} className='object-fill w-32 sm:w-40' />
                </a>

              </div>

            </div>

            <div className="w-1/5"></div>


            <div className="flex flex-col justify-end space-y-5">

              <div className="flex items-center gap-x-4">

                <div className="flex items-center justify-center bg-primary rounded-full p-3">
                  <EnvelopeOpenIcon className='w-6 h-6 text-white' />
                </div>

                <p className='text-white font-medium text-xs sm:text-sm'>Join our newsletter to stay up to date on features and releases.</p>

              </div>


              {/* SUBCRIPTION BUTTON */}

              <div className="relative">

                <input type='email' className="block w-full pl-5 pr-16 py-3.5 text-xs text-dark bg-white rounded-full" placeholder="Enter your email" required />

                <button type="submit" className="text-white absolute end-1.5 top-1.5 bg-primary rounded-full text-xs p-3.5">
                  <ArrowLongRightIcon className='w-4 h-4' />
                </button>

              </div>

              <p className="text-xs text-white/70 tracking-tight">
                By subscribing you agree to with our <Link className='text-white underline' href='/policy'>Privacy Policy</Link>
              </p>

            </div>

          </div>

        </div>

        <div className="bg-[#1C1C3D] p-6 sm:p-10 rounded-b-3xl">

          <div className="grid  lg:grid-cols-6 gap-3">

            <div className="w-full space-y-5 col-span-2 mb-5 lg:mb-0">

              <Link href="/">
                <Image
                  src='/images/logo_2.svg'
                  width={150}
                  height={150}
                  alt="Logo"
                  className="h-full max-w-full transition-all duration-200 ease-soft-in-out max-h-10" />
              </Link>

              <p className='text-xs md:text-sm text-white/90 lg:pt-4 font-light'>Make your complicated finance <br className='hidden lg:block' /> more simple.</p>

              <div className="flex items-center gap-4 flex-wrap">

                <Link href="#" className="inline-flex items-center justify-center p-2 border border-[#BABABA] rounded-full">
                  <Image src='/images/media/instagram.svg' width={18} height={18} alt='Instagram' />
                </Link>

                <Link href="#" className="inline-flex items-center justify-center p-2 border border-[#BABABA] rounded-full">
                  <Image src='/images/media/linkedin.svg' width={18} height={18} alt='Linkedin' />
                </Link>

                <Link href="#" className="inline-flex items-center justify-center p-2 border border-[#BABABA] rounded-full">
                  <Image src='/images/media/facebook.svg' width={18} height={18} alt='Facebook' />
                </Link>

                <Link href="#" className="inline-flex items-center justify-center p-2 border border-[#BABABA] rounded-full">
                  <Image src='/images/media/x.svg' width={18} height={18} alt='X' />
                </Link>

              </div>

            </div>

            <div className="w-full pt-2">

              <h2 className="text-xs md:text-sm font-medium text-white mb-4">Company</h2>

              <ul className='text-white/50 space-y-3 font-light list-none text-xs'>

                <li>
                  <Link href="/about">About</Link>
                </li>

                <li>
                  <Link href="/blog">Blog</Link>
                </li>

                <li>
                  <Link href="/affiliates">Affiliates</Link>
                </li>

                <li>
                  <Link href="/careers">Careers</Link>
                </li>

                <li>
                  <Link href="/faqs">FAQ</Link>
                </li>

              </ul>

            </div>

            <div className="w-full pt-2">

              <h2 className="text-xs md:text-sm font-medium text-white mb-4">Others</h2>

              <ul className='text-white/50 space-y-3 font-light list-none text-xs'>

                <li>
                  <Link href="/learn">Learn</Link>
                </li>

                <li>
                  <Link href="/business">Business</Link>
                </li>

                <li>
                  <Link href="/developers">Developers</Link>
                </li>

                <li>
                  <Link href="/help">Help & Support </Link>
                </li>

              </ul>

            </div>

            <div className="w-full pt-2">

              <h2 className="text-xs md:text-sm font-medium text-white mb-4">Legal</h2>

              <ul className='text-white/50 space-y-3 font-light list-none text-xs'>

                <li>
                  <Link href="/terms">Terms and Conditions</Link>
                </li>

                <li>
                  <Link href="/policy">Privacy Policy</Link>
                </li>

              </ul>

            </div>

            <div className="w-full pt-2">

              <h2 className="text-xs md:text-sm font-medium text-white mb-4">Contact</h2>

              <ul className='text-white/50 space-y-3 font-light list-none text-xs'>

                <li>
                  <span className="font-semibold">Address:</span> <br /> Lorem ipsum dolor sit amet consectetur
                </li>

                <li>
                  <span className="font-semibold">Email:</span> <br /> hello@regalvest.com
                </li>

              </ul>

            </div>

          </div>

          <p className="text-xs pt-10 text-white">© {new Date().getFullYear()} RegalVest. All right reserved.</p>

        </div>

      </div>

    </Container>
  )
}

export default Footer