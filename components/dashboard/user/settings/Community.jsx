import React from 'react'
import X from '@/public/images/social/X.svg'
import Linkedin from '@/public/images/social/linkedin.svg'
import Telegram from '@/public/images/social/telegram.svg'
import Facebook from '@/public/images/social/facebook.svg'
import Instagram from '@/public/images/social/instagram.svg'
import Thread from '@/public/images/social/thread.svg'
import Whatsapp from '@/public/images/social/whatsapp.svg'
import Image from 'next/image';
import { useSelector } from 'react-redux'

const Community = () => {

    const companyDetails = useSelector((state) => state.general.companyDetails);

    return (
        <div className="w-full tracking-tight">
            <div className="border border-gray-260 py-5 rounded-lg mb-5">
                <div className="md:px-5 px-3">
                    <h1 className='text-blue font-semibold text-base pb-2'>Explore our channels across  the digital space</h1>
                </div>

                <hr className="w-full mt-3 mb-7" />

                <div className="md:px-5 px-3 w-full sm:w-[70%] lg:w-1/2">

                    <div className="bg-[#F6F8FA] p-3 rounded">

                        <p className="text-xs text-blue font-medium">Connect with us</p>

                        <div className="flex items-center flex-wrap gap-5 xl:gap-x-7 mt-3">

                            {companyDetails?.twitter && (
                                <a href={companyDetails?.twitter} target="_blank" rel="noopener noreferrer">
                                    <Image src={X} width={26} height={25} />
                                </a>
                            )}

                            {companyDetails?.linkedin && (
                                <a href={companyDetails?.linkedin} target="_blank" rel="noopener noreferrer">
                                    <Image src={Linkedin} width={26} height={25} />
                                </a>
                            )}

                            {companyDetails?.telegram && (
                                <a href={companyDetails?.telegram} target="_blank" rel="noopener noreferrer">
                                    <Image src={Telegram} width={26} height={25} />
                                </a>
                            )}

                            {companyDetails?.facebook && (
                                <a href={companyDetails?.facebook} target="_blank" rel="noopener noreferrer">
                                    <Image src={Facebook} width={26} height={25} />
                                </a>
                            )}

                            {companyDetails?.instagram && (
                                <a href={companyDetails?.instagram} target="_blank" rel="noopener noreferrer">
                                    <Image src={Instagram} width={26} height={25} />
                                </a>
                            )}

                            {companyDetails?.thread && (
                                <a href={companyDetails?.thread} target="_blank" rel="noopener noreferrer">
                                    <Image src={Thread} width={26} height={25} />
                                </a>
                            )}

                            {companyDetails?.whatsapp && (
                                <a href={companyDetails?.whatsapp} target="_blank" rel="noopener noreferrer">
                                    <Image src={Whatsapp} width={26} height={25} />
                                </a>
                            )}

                            {companyDetails?.tiktok && (
                                <a
                                    href={companyDetails.tiktok}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center rounded-full"
                                >
                                    <i className="fa-brands fa-tiktok text-lg"></i>
                                </a>
                            )}

                            {companyDetails?.youtube && (
                                <a
                                    href={companyDetails?.youtube}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center rounded-full">
                                    <i className="fa-brands fa-youtube text-red-600 text-xl"></i>
                                </a>
                            )}

                        </div>

                    </div>

                </div>

            </div>
        </div>
    )
}

export default Community