import Header from '@/components/user/nav/Header';
import Container from '@/containers/Container';
import Hero from '@/public/images/hero.svg'
import Image from 'next/image';

export default function Home() {

  return (
    <>

      <Header />

      <div class="relative overflow-hidden bg-grayColor lg:overflow-auto">

        <Container>

          <div class="relative">

            <div class="lg:flex lg:items-center pt-12">

              <div class="text-center lg:text-left lg:w-1/2">
                <h1 class="text-4xl sm:text-5xl font-medium xl:text-[55px] sm:leading-[62px]">Modern way that makes running your business easier</h1>
                <div class="">
                  <p class="mt-8 text-lg text-gray-700">Odio incidunt nam sit illum. Voluptas doloribus asperiores quaerat aperiam. Quidem harum omnis beatae ipsum soluta!</p>
                  <div class="mt-12 flex justify-center gap-4 sm:gap-6 lg:justify-start">
                    <a href="/register" class="before:bg-primary astro-Z4ZYBUMP"><span class="text-white astro-Z4ZYBUMP">
                      Get started
                    </span></a>


                    <a href="#solution" class="before:border before:border-transparent before:bg-primary/10 "><span class="text-primary P">
                      Learn more
                    </span></a>


                  </div>
                </div>
              </div>

              <div class="w-1/2">
                  <Image  class="h-full object-cover w-full" src="/images/hero.svg" alt="app screenshot" width="627" height="614" />
              </div>

            </div>

          </div>

        </Container>

      </div>

    </>
  );
}
