import React from 'react'
import NewsCard from './NewsCard'
import news from '@/jsons/news'

const NewsLayout = () => {
    return (
        <div className="relative w-full flex flex-col min-w-0 break-words py-5 bg-white shadow-soft-xl rounded-lg bg-clip-border mt-4">

            <div className="px-5 border-b pb-3">

                <p className="text-base text-black font-medium">News - <span className='text-xs sm:text-sm tracking-tight text-gray-500'>Stay Informed on latest updates</span> </p>

            </div>

            <div className="pt-5 pb-1 px-5">

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4">

                    {news.map((news) => (
                        <NewsCard news={news} key={news.title} />
                    ))}

                </div>

            </div>

        </div>
    )
}

export default NewsLayout