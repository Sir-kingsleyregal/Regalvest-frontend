'use client'
import Container from '@/containers/Container'
import React from 'react'
import PlayStore from '@/public/images/play_store.svg'
import AppStore from '@/public/images/app_store.svg'
import Image from 'next/image'
import Link from 'next/link'
import { EnvelopeOpenIcon } from '@heroicons/react/24/outline'
import { useSelector } from 'react-redux'
import Subscribe from './Subscribe'

const Footer = () => {

  const companyDetails = useSelector((state) => state.general.companyDetails);

  return (
    <Container>

      <div className="py-7">

        <div className="bg-[#1C1C3D] p-6 sm:p-12 rounded-t-3xl border-b border-white/20">

          <div className="flex items-start flex-wrap lg:flex-nowrap justify-between space-y-6">

            <div className="lg:mb-0 max-w-md">

              <h2 className='text-xl font-medium text-white sm:text-2xl tracking-tighter'>Download the Regalvest app to start your savings, <span className='text-white/70'>trading & investing journey now.</span> </h2>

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

                <p className='text-white font-medium text-xs sm:text-sm'>Subscribe to our newsletter to stay up to date on new features, announcements and more.</p>

              </div>


              {/* SUBCRIPTION BUTTON */}

             <Subscribe />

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

              <p className='text-xs text-white/90 lg:pt-2 font-light leading-5'>Trade. Save. Pay. Invest.  Remit. Send. <br className='hidden lg:block' /> Watch. Play. Explore.  Regalvest is the <br className='hidden lg:block' /> super platform that does it all.</p>

              <div className="flex items-center gap-3 flex-wrap text-white">
                {companyDetails?.instagram && (
                  <Link
                    href={companyDetails.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-9 h-9 border border-[#BABABA] rounded-full"
                  >
                    <i className="fa-brands fa-instagram text-lg"></i>
                  </Link>
                )}

                {companyDetails?.linkedin && (
                  <Link
                    href={companyDetails.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-9 h-9 border border-[#BABABA] rounded-full"
                  >
                    <i className="fa-brands fa-linkedin-in text-lg"></i>
                  </Link>
                )}

                {companyDetails?.facebook && (
                  <Link
                    href={companyDetails.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-9 h-9 border border-[#BABABA] rounded-full"
                  >
                    <i className="fa-brands fa-facebook-f text-lg"></i>
                  </Link>
                )}

                {companyDetails?.twitter && (
                  <Link
                    href={companyDetails.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-9 h-9 border border-[#BABABA] rounded-full"
                  >
                    <i className="fa-brands fa-x-twitter text-lg"></i>
                  </Link>
                )}

                {companyDetails?.telegram && (
                  <Link
                    href={companyDetails.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-9 h-9 border border-[#BABABA] rounded-full"
                  >
                    <i className="fa-brands fa-telegram text-lg"></i>
                  </Link>
                )}

                {companyDetails?.youtube && (
                  <Link
                    href={companyDetails.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-9 h-9 border border-[#BABABA] rounded-full"
                  >
                    <i className="fa-brands fa-youtube text-lg"></i>
                  </Link>
                )}

                {companyDetails?.tiktok && (
                  <Link
                    href={companyDetails.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-9 h-9 border border-[#BABABA] rounded-full"
                  >
                    <i className="fa-brands fa-tiktok text-lg"></i>
                  </Link>
                )}

                {companyDetails?.whatsapp && (
                  <Link
                    href={companyDetails.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-9 h-9 border border-[#BABABA] rounded-full"
                  >
                    <i className="fa-brands fa-whatsapp text-lg"></i>
                  </Link>
                )}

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

              <h2 className="text-xs md:text-sm font-medium text-white mb-4">Explore </h2>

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

              </ul>

            </div>

            <div className="w-full pt-2">

              <h2 className="text-xs md:text-sm font-medium text-white mb-4">Legal</h2>

              <ul className='text-white/50 space-y-3 font-light list-none text-xs'>

                <li>
                  <Link href="/terms">Terms and Conditions</Link>
                </li>

                <li>
                  <Link href="#">Privacy Policy</Link>
                </li>

              </ul>

            </div>

            <div className="w-full pt-2">

              <h2 className="text-xs md:text-sm font-medium text-white mb-4">Support</h2>

              <ul className='text-white/50 space-y-3 font-light list-none text-xs'>

                <li>
                  <Link href="/help">Help Center</Link>
                </li>

                <li>
                  <Link href="/contact">Contact Support </Link>
                </li>

                <li>
                  <Link href="/faqs">FAQ</Link>
                </li>

                <li>
                  <span className="font-semibold text-white">Email:</span> <br /> {companyDetails?.email}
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