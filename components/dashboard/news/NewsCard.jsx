import React from 'react'

const NewsCard = ({ news }) => {

    const { title, desc, image } = news

    return (
        <div className="border rounded-lg p-3">

            <div className="bg-cover bg-center h-36 rounded-xl flex items-center justify-center"
                style={{ backgroundImage: `url(${image})` }}>

                <div class="bg-white/50 shadow cursor-pointer p-2.5 rounded-full border-2 border-white backdrop-filter backdrop-blur-md">
                    <svg class='w-3.5 h-3.5 text-white' viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1.83984 9.44369C1.83984 11.0146 3.56775 11.9722 4.89984 11.1397L9.55749 8.22866C10.8108 7.44532 10.8108 5.62 9.55749 4.83666L4.89984 1.92563C3.56774 1.09307 1.83984 2.05077 1.83984 3.62163V9.44369Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                </div>

            </div>

            <div className="space-y-1.5 mt-4">
                <h2 className="text-base text-black font-semibold leading-5"> {title} </h2>
                <p className="text-xs tracking-tight leading-5"> {desc} </p>
            </div>

        </div>
    )
}

export default NewsCard