import Banner from '@/components/user/Banner';
import Header from '@/components/user/nav/Header';
import Container from '@/containers/Container';
import { PaperAirplaneIcon, WalletIcon, GlobeAltIcon, ArrowLongRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import FirstImage from '@/public/images/02.svg'
import Image from 'next/image';

export default function Home() {

  console.log(FirstImage);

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

        <div class="flex flex-col items-center justify-center mx-auto lg:mx-0 lg:justify-between gap-6 sm:w-4/5 lg:w-full lg:flex-row lg:gap-32 py-12">

            <div class="relative lg:w-[60%[">
              <Image class="" src="/images/01.svg" alt="stats illustration" width="652" height="463" />
            </div>

            <div class="h-full lg:w-[40%]">

              <h3 class="text-2xl font-semibold text-black lg:text-3xl pb-5 tracking-tight">Invest to build wealth</h3>

              <p class="text-dark text-xs sm:text-sm lg:leading-7 mb-8">
                Designed to help you own your future. Tell us how wealthy you want to be at retirement and we'll build a personalized investment plan for you.
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto aperiam quibusdam deserunt? Nulla asperiores autem labore vel non voluptatum possimus!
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

          <div class="flex flex-col items-center justify-center mx-auto lg:mx-0 lg:justify-between gap-6 sm:w-4/5 lg:w-full lg:flex-row lg:gap-32 py-12">

            <div class="h-full lg:w-[50%]">

              <h3 class="text-2xl font-semibold text-black lg:text-3xl pb-5 tracking-tight">Savings</h3>

              <p class="text-dark text-xs sm:text-sm lg:leading-7 mb-8">
                Set money aside & Lock the funds to achieve future goals. Upfront interest. Up to 40% p.a
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure porro deserunt sapiente atque sunt cum possimus vel iusto sint nostrum nobis nulla fugit reiciendis dolor, nihil vitae dolorum! Pariatur, molestiae.
              </p>

              <Link href="" className='flex items-center gap-x-2 text-black font-semibold text-xs tracking-tight'>
                Explore our saving plans
                <ArrowLongRightIcon className='h-3 w-3' />
              </Link>


            </div>

            <div class="relative lg:w-[40%]">
              <Image class="" src="/images/02.svg" alt="stats illustration" width="490" height="486" />
            </div>

          </div>

        </Container>

      </div>

    </>
  );
}
