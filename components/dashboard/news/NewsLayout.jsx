import React from 'react'

const NewsLayout = () => {
    return (
        <div className="relative w-full flex flex-col min-w-0 break-words py-5 bg-white shadow-soft-xl rounded-lg bg-clip-border mt-4">

            <div className="px-5 border-b pb-3">

                <p className="text-base text-black font-medium">News - <span className='text-xs sm:text-sm tracking-tight text-gray-500'>Stay Informed on latest updates</span> </p>

            </div>

            <div className="pt-8 pb-4 px-5"></div>

        </div>
    )
}

export default NewsLayout