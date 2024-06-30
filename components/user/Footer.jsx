import Container from '@/containers/Container'
import React from 'react'
import PlayStore from '@/public/images/dashboard/play_store.svg'
import AppStore from '@/public/images/dashboard/app_store.svg'
import Image from 'next/image'
import Link from 'next/link'

const Footer = () => {
  return (
    <Container>

      <div className="py-7">

        <div className="bg-primary p-8 sm:p-12 rounded-t-3xl">

          <div className="flex items-start flex-wrap lg:flex-nowrap justify-between">

            <div className="space-y-3 mb-5 lg:mb-0">
              <h2 className='text-2xl font-medium text-white sm:text-4xl tracking-tight max-w-sm'>Get the RegalVest mobile app</h2>
              <p className="text-xs text-white">With RegalVest, you can access your account anywhere anytime for balance and much more</p>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-x-2">

              <a href="http://" target="_blank" rel="noopener noreferrer">
                <Image src={PlayStore} width={90} height={34} className='object-fill w-28 sm:w-32 2xl:w-40' />
              </a>

              <a href="http://" target="_blank" rel="noopener noreferrer">
                <Image src={AppStore} width={90} height={34} className='object-fill w-28 sm:w-32 2xl:w-40' />
              </a>

            </div>

          </div>

        </div>

        <div className="bg-[#1C1C3D] p-8 sm:p-12 rounded-b-3xl">

          <div className="grid  lg:grid-cols-6 gap-4">

            <div className="w-full space-y-5 col-span-2">

              <Link href="/">
                <Image
                  src='/images/logo_2.svg'
                  width={150}
                  height={150}
                  alt="Logo"
                  className="h-full max-w-full transition-all duration-200 ease-soft-in-out max-h-10" />
              </Link>

              <p className='text-xs md:text-sm text-white/50 lg:pt-4'>Make your complicated finance <br /> more simple.</p>

            </div>

            <div className="w-full pt-2">

              <h2 className="text-sm md:text-base font-medium text-white mb-4">Products</h2>

              <ul className='text-white/50 space-y-3 font-light list-none text-xs'>

                <li>
                  <Link href="#">Save</Link>
                </li>

                <li>
                  <Link href="#">Invest</Link>
                </li>

                <li>
                  <Link href="#">Trade</Link>
                </li>

              </ul>

            </div>

            <div className="w-full pt-2">

              <h2 className="text-base font-medium text-white mb-4">Company</h2>

              <ul className='text-white/50 space-y-3 font-light list-none text-xs'>

                <li>
                  <Link href="/about">About</Link>
                </li>

                <li>
                  <Link href="#">NFTs</Link>
                </li>

                <li>
                  <Link href="#">Stacking</Link>
                </li>

              </ul>

            </div>

            <div className="w-full pt-2">

              <h2 className="text-base font-medium text-white mb-4">Support</h2>

              <ul className='text-white/50 space-y-3 font-light list-none text-xs'>

                <li>
                  <Link href="/contact">Help</Link>
                </li>

                <li>
                  <Link href="/faqs">FAQ</Link>
                </li>

                <li>
                  <Link href="/contact">Contact</Link>
                </li>

              </ul>

            </div>

            <div className="w-full pt-2">

              <h2 className="text-base font-medium text-white mb-4">Legal</h2>

              <ul className='text-white/50 space-y-3 font-light list-none text-xs'>

                <li>
                  <Link href="#">Privacy Policy</Link>
                </li>

                <li>
                  <Link href="#">Term of Service</Link>
                </li>

                <li>
                  <Link href="#">Cookies</Link>
                </li>

              </ul>

            </div>

          </div>

        </div>

        <div className="flex items-center flex-col sm:flex-row sm:justify-between pt-7 gap-5 flex-wrap sm:flex-nowrap">

          <p className="text-xs">© {new Date().getFullYear()} RegalVest. All right reserved.</p>

          <div className="flex items-center gap-x-2 justify-end">

            <a href='#' className="flex items-center justify-center p-2 bg-success rounded-full">
              <svg className='w-4 h-4' viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10.5 8C10.5 8.49445 10.3534 8.9778 10.0787 9.38893C9.80397 9.80005 9.41352 10.1205 8.95671 10.3097C8.49989 10.4989 7.99723 10.5484 7.51227 10.452C7.02732 10.3555 6.58186 10.1174 6.23223 9.76777C5.8826 9.41814 5.6445 8.97268 5.54804 8.48773C5.45157 8.00277 5.50108 7.50011 5.6903 7.04329C5.87952 6.58648 6.19995 6.19603 6.61107 5.92133C7.0222 5.64662 7.50555 5.5 8 5.5C8.66281 5.50076 9.29825 5.76439 9.76693 6.23307C10.2356 6.70175 10.4992 7.33719 10.5 8ZM15.8125 4.5625V11.4375C15.8112 12.5974 15.3498 13.7095 14.5296 14.5296C13.7095 15.3498 12.5974 15.8112 11.4375 15.8125H4.5625C3.40258 15.8112 2.29055 15.3498 1.47036 14.5296C0.650172 13.7095 0.188814 12.5974 0.1875 11.4375V4.5625C0.188814 3.40258 0.650172 2.29055 1.47036 1.47036C2.29055 0.650172 3.40258 0.188814 4.5625 0.1875H11.4375C12.5974 0.188814 13.7095 0.650172 14.5296 1.47036C15.3498 2.29055 15.8112 3.40258 15.8125 4.5625ZM11.75 8C11.75 7.25832 11.5301 6.5333 11.118 5.91661C10.706 5.29993 10.1203 4.81928 9.43506 4.53545C8.74984 4.25162 7.99584 4.17736 7.26841 4.32206C6.54098 4.46675 5.8728 4.8239 5.34835 5.34835C4.8239 5.8728 4.46675 6.54098 4.32206 7.26841C4.17736 7.99584 4.25162 8.74984 4.53545 9.43506C4.81928 10.1203 5.29993 10.706 5.91661 11.118C6.5333 11.5301 7.25832 11.75 8 11.75C8.99422 11.7489 9.94739 11.3534 10.6504 10.6504C11.3534 9.94739 11.7489 8.99422 11.75 8ZM13 3.9375C13 3.75208 12.945 3.57082 12.842 3.41665C12.739 3.26248 12.5926 3.14232 12.4213 3.07136C12.25 3.00041 12.0615 2.98184 11.8796 3.01801C11.6977 3.05419 11.5307 3.14348 11.3996 3.27459C11.2685 3.4057 11.1792 3.57275 11.143 3.7546C11.1068 3.93646 11.1254 4.12496 11.1964 4.29627C11.2673 4.46757 11.3875 4.61399 11.5417 4.717C11.6958 4.82002 11.8771 4.875 12.0625 4.875C12.3111 4.875 12.5496 4.77623 12.7254 4.60041C12.9012 4.4246 13 4.18614 13 3.9375Z" fill="white" />
              </svg>
            </a>

            <a href='#' className="flex items-center justify-center p-2 bg-success rounded-full">
              <svg className='w-4 h-4' viewBox="0 0 10 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.7526 3H6.2526C5.79235 3 5.41927 3.3731 5.41927 3.83333V6.33333H8.7526C8.84735 6.33123 8.93727 6.37533 8.9936 6.45158C9.04994 6.52783 9.06577 6.62667 9.03594 6.71667L8.41927 8.55C8.36244 8.71825 8.20519 8.832 8.0276 8.83333H5.41927V15.0833C5.41927 15.3134 5.23269 15.5 5.0026 15.5H2.91927C2.68915 15.5 2.5026 15.3134 2.5026 15.0833V8.83333H1.2526C1.02249 8.83333 0.835938 8.64675 0.835938 8.41667V6.75C0.835938 6.51992 1.02249 6.33333 1.2526 6.33333H2.5026V3.83333C2.5026 1.99238 3.99502 0.5 5.83594 0.5H8.7526C8.98269 0.5 9.16927 0.68655 9.16927 0.916667V2.58333C9.16927 2.81345 8.98269 3 8.7526 3Z" fill="white" />
              </svg>
            </a>

            <a href='#' className="flex items-center justify-center p-2 bg-success rounded-full">
              <svg className='w-4 h-4' viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15.478 2.59783C15.091 3.1141 14.6232 3.56444 14.0926 3.93147C14.0926 4.06633 14.0926 4.20118 14.0926 4.34354C14.0969 6.79258 13.1186 9.14092 11.3772 10.8621C9.63571 12.5833 7.27671 13.5333 4.82909 13.4991C3.41404 13.5038 2.01711 13.1808 0.747731 12.5551C0.679281 12.5252 0.635139 12.4575 0.635397 12.3828V12.3003C0.635397 12.1928 0.722572 12.1056 0.830106 12.1056C2.22106 12.0597 3.5624 11.5774 4.66433 10.727C3.40532 10.7016 2.27254 9.95575 1.75121 8.80892C1.72489 8.74634 1.73308 8.67442 1.77286 8.61933C1.81262 8.56425 1.87821 8.53392 1.94592 8.53925C2.32856 8.57767 2.71503 8.54208 3.08421 8.43433C1.69437 8.14583 0.650055 6.992 0.500597 5.57975C0.495289 5.512 0.525647 5.44642 0.580714 5.40658C0.635772 5.36684 0.70758 5.35858 0.770197 5.385C1.14316 5.54958 1.54579 5.63625 1.95341 5.63967C0.73558 4.84038 0.209555 3.32004 0.672839 1.93852C0.720664 1.80428 0.835555 1.7051 0.975297 1.67745C1.11503 1.64979 1.25901 1.69774 1.35431 1.80366C2.99771 3.55271 5.25575 4.59497 7.6523 4.71066C7.59096 4.46571 7.5608 4.21397 7.56246 3.96143C7.58488 2.63727 8.40421 1.45768 9.63688 0.974893C10.8695 0.492118 12.2715 0.801694 13.1865 1.7587C13.8102 1.63988 14.4132 1.43038 14.9763 1.13684C15.0175 1.11109 15.0699 1.11109 15.1111 1.13684C15.1369 1.17811 15.1369 1.23043 15.1111 1.2717C14.8384 1.89627 14.3776 2.4201 13.7931 2.77016C14.305 2.7108 14.8078 2.59006 15.2909 2.41053C15.3315 2.38285 15.385 2.38285 15.4256 2.41053C15.4597 2.42612 15.4852 2.45593 15.4953 2.49202C15.5054 2.52811 15.499 2.56682 15.478 2.59783Z" fill="white" />
              </svg>
            </a>

            <a href='#' className="flex items-center justify-center p-2 bg-success rounded-full">
              <svg className='w-4 h-4' viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19.8164 13.6833V19.1995C19.8164 19.3349 19.7003 19.4511 19.5648 19.4511H16.7197C16.5842 19.4511 16.468 19.3349 16.468 19.1995V14.0704C16.468 12.7156 15.9842 11.7866 14.7648 11.7866C13.8358 11.7866 13.2939 12.4059 13.0422 13.0059C12.9455 13.2188 12.9261 13.5285 12.9261 13.8188V19.1995C12.9261 19.3349 12.81 19.4511 12.6745 19.4511H9.84869C9.71321 19.4511 9.59708 19.3349 9.59708 19.1995C9.59708 17.8253 9.63579 11.1866 9.59708 9.63817C9.59708 9.50268 9.71321 9.38656 9.84869 9.38656H12.6939C12.8293 9.38656 12.9455 9.50268 12.9455 9.63817V10.8188C12.9455 10.8382 12.9261 10.8382 12.9261 10.8575H12.9455V10.8188C13.3906 10.1414 14.1842 9.1543 15.9648 9.1543C18.1713 9.1543 19.8164 10.6059 19.8164 13.6833ZM4.64224 19.4704H7.4874C7.62288 19.4704 7.73901 19.3543 7.73901 19.2188V9.63817C7.73901 9.50268 7.62288 9.38656 7.4874 9.38656H4.64224C4.50675 9.38656 4.39062 9.50268 4.39062 9.63817V19.2188C4.40998 19.3543 4.50675 19.4704 4.64224 19.4704Z" fill="white" />
                <path d="M5.97969 8.1293C6.9738 8.1293 7.77969 7.32341 7.77969 6.3293C7.77969 5.33518 6.9738 4.5293 5.97969 4.5293C4.98557 4.5293 4.17969 5.33518 4.17969 6.3293C4.17969 7.32341 4.98557 8.1293 5.97969 8.1293Z" fill="white" />
              </svg>
            </a>

          </div>


        </div>

      </div>

    </Container>
  )
}

export default Footer