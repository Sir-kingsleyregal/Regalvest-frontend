import Banner from '@/components/user/Banner';
import Header from '@/components/user/nav/Header';
import Container from '@/containers/Container';
import { PaperAirplaneIcon, WalletIcon, GlobeAltIcon, ArrowLongRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import FirstImage from '@/public/images/04.svg'
import Image from 'next/image';
import { CheckCircleIcon } from '@heroicons/react/24/solid';
import { CheckCircleIcon as CheckCircleIcon2 } from '@heroicons/react/24/outline';
import assets from '@/jsons/assets'
import { EachElement } from '@/utils/Each';
import Footer from '@/components/user/Footer';

export default function Home() {

  return (
    <>

      <Header />

      <Banner />

      <div className="bg-blue py-10">
        <Container>

          <div className="flex items-center justify-center lg:justify-between flex-wrap lg:flex-nowrap gap-8 text-white">

            <div className="flex gap-x-3 items-center">
              <div className="bg-black rounded-full p-3 flex items-center justify-center">
                <PaperAirplaneIcon className='w-5 h-5' />
              </div>
              <p className="text-xs leading-5">Developed with the highest <br /> care. Always updated.</p>
            </div>

            <div className="flex gap-x-3 items-center">
              <div className="bg-black rounded-full p-3 flex items-center justify-center">
                <GlobeAltIcon className='w-5 h-5' />
              </div>
              <p className="text-xs leading-5">Get free goodies from all over  <br /> the world after purchase</p>
            </div>

            <div className="flex gap-x-3 items-center">
              <div className="bg-black rounded-full p-3 flex items-center justify-center">
                <WalletIcon className='w-5 h-5' />
              </div>
              <p className="text-xs leading-5">Save up to 10% of every <br /> purchase you made</p>
            </div>

          </div>

        </Container>
      </div>

      <div className="bg-white">

        <Container>

          <div className="flex flex-col items-center justify-center mx-auto lg:mx-0 lg:justify-between gap-6 sm:w-4/5 lg:w-full lg:flex-row lg:gap-32 py-12">

            <div className="relative lg:w-[60%[">
              <Image className="" src="/images/01.svg" alt="stats illustration" width="652" height="463" />
            </div>

            <div className="h-full lg:w-[40%]">

              <h3 className="text-2xl font-semibold text-black lg:text-3xl pb-5 tracking-tight">Invest to build wealth</h3>

              <p className="text-dark text-xs sm:text-sm lg:leading-7 mb-8">
                Designed to help you own your future. Tell us how wealthy you want to be at retirement and we'll build a personalized investment plan for you.
              </p>

              <Link href="" className='flex items-center gap-x-2 text-black font-semibold text-xs tracking-tight'>
                Explore our investment packages
                <ArrowLongRightIcon className='h-3 w-3' />
              </Link>


            </div>

          </div>

        </Container>

      </div>

      <div className="bg-[#F8FAFC]">
        <Container>
          <div className="flex flex-col-reverse lg:flex-row items-center justify-center mx-auto lg:mx-0 lg:justify-between gap-6 sm:w-4/5 lg:w-full lg:gap-32 py-12">

            <div className="h-full lg:w-[40%]">

              <h3 className="text-2xl font-semibold text-black lg:text-3xl pb-5 tracking-tight">Savings</h3>

              <p className="text-dark text-xs sm:text-sm lg:leading-7 mb-8">
                Set money aside & Lock the funds to achieve future goals. Upfront interest. Up to 40% p.a
              </p>

              <div className="mt-2 mb-9 space-y-4">

                <div className="flex items-center gap-x-2">
                  <CheckCircleIcon className='h-4 w-4' />
                  <p className="text-xs">Accept any method of payment</p>
                </div>

                <div className="flex items-center gap-x-2">
                  <CheckCircleIcon className='h-4 w-4' />
                  <p className="text-xs">Apply discounts and issue refunds</p>
                </div>

              </div>

              <Link href="" className="flex items-center gap-x-2 text-black font-semibold text-xs tracking-tight">
                Explore our saving plans
                <ArrowLongRightIcon className="h-3 w-3" />
              </Link>

            </div>
            <div className="relative lg:w-[40%]">
              <Image className="" src="/images/02.svg" alt="stats illustration" width="490" height="486" />
            </div>
          </div>
        </Container>
      </div>

      <div className="bg-white">

        <Container>

          <div className="flex flex-col items-center justify-center mx-auto lg:mx-0 lg:justify-between gap-6 sm:w-4/5 lg:w-full lg:flex-row lg:gap-32 py-12">

            <div className="relative lg:w-[60%[">
              <Image className="" src="/images/03.svg" alt="stats illustration" width="550" height="463" />
            </div>

            <div className="h-full lg:w-[40%]">

              <h3 className="text-2xl font-semibold text-black lg:text-3xl pb-5 tracking-tight">Stocks and NTFs</h3>

              <p className="text-dark text-xs sm:text-sm lg:leading-7">
                We help you invest and manage your money into a portfolio of expertly selected US stocks based on their long-term growth opportunities and quality earnings.
              </p>

              <div className="mt-6 mb-9 space-y-4">

                <div className="flex items-center gap-x-2">
                  <CheckCircleIcon className='h-4 w-4' />
                  <p className="text-xs text-dark">Run loyalty program to reward customers</p>
                </div>

                <div className="flex items-center gap-x-2">
                  <CheckCircleIcon className='h-4 w-4' />
                  <p className="text-xs text-dark">Keep notes on valuable customer preferences</p>
                </div>

              </div>

              <Link href="" className='flex items-center gap-x-2 text-black font-semibold text-xs tracking-tight'>
                Explore stock options
                <ArrowLongRightIcon className='h-3 w-3' />
              </Link>


            </div>

          </div>

        </Container>

      </div>

      <div className="bg-white">

        <Container>

          <div className="flex flex-col items-center justify-center mx-auto lg:mx-0 lg:justify-between gap-6 sm:w-4/5 lg:w-full lg:flex-row lg:gap-12 gap-y-12 py-12">

            <div className="relative lg:w-[30%[">
              <Image className="w-80 lg:w-full" src="/images/04.svg" alt="stats illustration" width="420" height="624" />
            </div>

            <div className="h-full lg:w-[60%]">

              <div className="max-w-2xl">

                <h3 className="text-3xl font-semibold text-black lg:text-5xl pb-5 tracking-tight">Do more with your <br /> money with RegalVest</h3>

                <p className="text-dark text-xs sm:text-sm lg:leading-7">
                  Lorem ipsum dolor sit amet consectetur. Sagittis elit nunc ut at enim adipiscing pretium aliquam. Massa ac ultrices vestibulum in quis purus id urna. Malesuada pellentesque consequat interdum egestas.
                </p>

                {/* ASSETS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-8">

                  <EachElement of={assets} render={(item, index) => (
                    <div className="bg-[#F6F7F9] p-3 rounded-lg">
                      <div className="flex gap-x-2 items-start tracking-tight">
                        <CheckCircleIcon2 className='w-5 h-5 text-success' />
                        <div className="flex-1">
                          <h2 className="text-sm font-semibold pb-0.5"> {item.name} </h2>
                          <p className="text-xs text-dark"> {item.des} </p>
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

      <div className="bg-white py-12">

        <Container>

          <div className="max-w-xl m-auto text-center space-y-5">

            <p className="text-sm font-medium text-primary">PRODUCT FEATURES</p>

            <h3 className="text-3xl font-medium text-black lg:text-5xl tracking-tight">Do more with your money with RegalVest</h3>

            <p className="text-sm text-dark">
              Lorem ipsum dolor sit amet consectetur. Sagittis elit nunc ut at enim adipiscing pretium aliquam. Massa ac ultrices vestibulum in quis purus id urna.
            </p>

          </div>

          <div className="max-w-5xl mx-auto pt-12">

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">

              <EachElement of={assets} render={(item, index) => (
                <div className="bg-[#F6F7F9] p-3 rounded-lg">
                  <div className="flex gap-x-2 items-start tracking-tight">
                    <CheckCircleIcon2 className='w-5 h-5 text-primary' />
                    <div className="flex-1">
                      <h2 className="text-sm font-semibold pb-0.5"> {item.name} </h2>
                      <p className="text-xs text-dark"> {item.des} </p>
                    </div>
                  </div>
                </div>
              )} />

            </div>

          </div>

        </Container>

      </div>

      <div className="bg-[#F6F7F9] py-12">

        <Container>

          <div className="max-w-2xl m-auto text-center space-y-5 mb-12">

            <p className="text-sm font-medium text-primary uppercase">2,157 people have said how good RegalVest</p>

            <h3 className="text-2xl font-medium text-black lg:text-4xl tracking-tight">What our user says about us</h3>

          </div>

          <div className="flex flex-wrap lg:flex-nowrap gap-3 m-auto justify-center">

            <div className="space-y-4 rounded-md bg-white p-5 w-full sm:w-[calc(50%-1.25rem)] lg:w-[calc(33.333%-1.25rem)]">

              <Image src='/images/star.svg' width={85} height={16} />

              <p className='text-xs 2xl:text-sm leading-6 text-blue'>“You made it so simple. My new site is so much faster and easier to work with than my old site. I just choose the page, make the change.”</p>

              <div className="flex items-center gap-x-2 pt-4">

                <img className="h-10 w-10 rounded-full" src="https://astrolus-premium.netlify.app/images/avatars/avatar-3.webp" alt="user avatar" width="400" height="400" loading="lazy" />

                <div>
                  <h3 className="text-sm font-medium text-blue">Leslie Alexander</h3>
                  <p className="text-[12px] text-gray-600">Freelance React Developer</p>
                </div>

              </div>

            </div>

            <div className="space-y-4 rounded-md bg-white p-5 w-full sm:w-[calc(50%-1.25rem)] lg:w-[calc(33.333%-1.25rem)]">

              <Image src='/images/star.svg' width={85} height={16} />

              <p className='text-xs 2xl:text-sm leading-6 text-blue'>“You made it so simple. My new site is so much faster and easier to work with than my old site. I just choose the page, make the change.”</p>

              <div className="flex items-center gap-x-2 pt-4">

                <img className="h-10 w-10 rounded-full" src="https://astrolus-premium.netlify.app/images/avatars/avatar-3.webp" alt="user avatar" width="400" height="400" loading="lazy" />

                <div>
                  <h3 className="text-sm font-medium text-blue">Leslie Alexander</h3>
                  <p className="text-[12px] text-gray-600">Freelance React Developer</p>
                </div>

              </div>

            </div>

            <div className="space-y-4 rounded-md bg-white p-5 w-full sm:w-[calc(50%-1.25rem)] lg:w-[calc(33.333%-1.25rem)]">

              <Image src='/images/star.svg' width={85} height={16} />

              <p className='text-xs 2xl:text-sm leading-6 text-blue'>“You made it so simple. My new site is so much faster and easier to work with than my old site. I just choose the page, make the change.”</p>

              <div className="flex items-center gap-x-2 pt-4">

                <img className="h-10 w-10 rounded-full" src="https://astrolus-premium.netlify.app/images/avatars/avatar-3.webp" alt="user avatar" width="400" height="400" loading="lazy" />

                <div>
                  <h3 className="text-sm font-medium text-blue">Leslie Alexander</h3>
                  <p className="text-[12px] text-gray-600">Freelance React Developer</p>
                </div>

              </div>

            </div>

          </div>

          <div className="m-auto mt-8 text-center">
            <Link href="#" className='text-xs font-medium text-center m-auto text-blue border-b border-blue pb-1' >Check all 2,157 reviews</Link>
          </div>

        </Container>

      </div>

      <Footer />

    </>
  );
}
