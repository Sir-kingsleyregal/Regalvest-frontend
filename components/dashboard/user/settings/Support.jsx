import React from 'react'
import { useSelector } from 'react-redux';

const Support = () => {

  const companyDetails = useSelector((state) => state?.general?.companyDetails);

  return (
    <div className="w-full tracking-tight">
      <div className="border border-gray-300 py-5 rounded-lg mb-5">
        <div className="md:px-5 px-3 flex items-center gap-x-2 flex-wrap gap-y-2">
          <h1 className='text-blue font-semibold text-base'>Reach out to us anytime for assistance - </h1>
          <p className="text-xs leading-5">We're committed to providing you with the best possible experience.</p>
        </div>

        <hr className="w-full mt-3 mb-7" />

        <div className="md:px-5 px-3 w-full sm:w-[90%] md:w-[100%] 2xl:w-[70%]">

          <div className="bg-primary rounded-3xl px-10 py-12 text-white relative overflow-hidden">

            <div className="max-w-lg">

              <h3 className="text-lg sm:text-xxl lg:text-2xl max-w-lg mb-8">
                Get help when you need it. Our dedicated support team is here to assist you with any questions or concerns.
              </h3>

              <a className='text-xs sm:text-sm' href={`mailto:${companyDetails?.email}`}>
                Email: {companyDetails?.email}
              </a>

              <br />

              <a className='text-xs sm:text-sm' href={`tel:${companyDetails?.phone}`}>
                Phone: {companyDetails?.phone}
              </a>


            </div>
            <div className="absolute right-0 top-0 bottom-0 hidden lg:block">
              <img src="/images/about_logo.svg" className="w-full h-full object-cover" alt="About Logo" />
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}

export default Support