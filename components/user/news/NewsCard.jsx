import React from 'react'
import Image from 'next/image'

const NewsCard = ({ item, className }) => {
    
    return (
        <div className='flex flex-col'>

            <div className="flex items-center justify-center relative">

                <Image
                    className={`rounded-lg ${className} h-48 sm:h-40 shadow-transparent object-cover transition-shadow duration-300`}
                    src={item.image}
                    alt="Blog"
                    loading="lazy"
                    width="1556"
                    height="778"
                />

                {item?.video && (
                    <div className="absolute inset-0 flex items-center justify-center cursor-pointer">
                        <div className="flex items-center justify-center w-12 h-12 md:w-10 md:h-10 bg-white rounded-full">
                            <svg width="11" height="14" viewBox="0 0 11 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M3.23492 12.8405C2.0319 13.7196 0.339844 12.8604 0.339844 11.3704V1.9651C0.339844 0.475097 2.0319 -0.384105 3.23492 0.495024L9.6701 5.19766C10.6654 5.92501 10.6654 7.41047 9.6701 8.13782L3.23492 12.8405Z" fill="#18181B" />
                            </svg>

                        </div>
                    </div>
                )}

            </div>

            <div className="pt-4 space-y-1.5 tracking-tight">

                <h4 className="text-xs text-primary font-medium"> {item.author} • {item.date} </h4>

                <h1 className="text-base font-semibold overflow-hidden line-clamp-2 leading-6">
                    {item.title}
                </h1>

                <p className="text-xs text-dark overflow-hidden line-clamp-3"> {item.desc} </p>

            </div>

        </div>
    )
}

export default NewsCard
