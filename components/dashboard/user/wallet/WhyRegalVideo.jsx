import React from 'react'

const WhyRegalVideo = () => {
  return (
    <div className="h-full min-h-40 2xl:min-h-44  flex-1 bg-[url('/images/dashboard/why.png')] relative bg-cover bg-center rounded-xl flex items-center flex-col justify-center">

      <div className="absolute left-0 bottom-0 bg-black opacity-50 rounded-xl w-full h-full"></div>

      <div class="bg-white/50 z-10 mb-5 shadow cursor-pointer px-3.5 py-3 rounded-lg border-2 border-white backdrop-filter backdrop-blur-md">
        <svg class='w-3.5 h-3.5 text-white' viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1.83984 9.44369C1.83984 11.0146 3.56775 11.9722 4.89984 11.1397L9.55749 8.22866C10.8108 7.44532 10.8108 5.62 9.55749 4.83666L4.89984 1.92563C3.56774 1.09307 1.83984 2.05077 1.83984 3.62163V9.44369Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>

      <h2 className="font-semibold text-xs md:text-[11px] lg:text-xs text-white relative z-10">Why RegalVest investment Is Charging Up ?</h2>

    </div>
  )
}

export default WhyRegalVideo