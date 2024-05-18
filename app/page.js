import Banner from '@/components/user/Banner';
import Header from '@/components/user/nav/Header';
import Container from '@/containers/Container';
import { PaperAirplaneIcon, WalletIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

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

    </>
  );
}
