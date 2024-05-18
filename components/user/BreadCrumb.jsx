import React from 'react'

const BreadCrumb = ({ title, desc }) => {
  return (
    <div className="bg-grayColor py-10 md:py-16">

      <div className="w-[80%] sm:max-w-xl mx-auto text-center space-y-5">


        <h3 className="text-2xl sm:text-3xl  font-medium text-black lg:text-5xl tracking-tight"> { title } </h3>

        <p className="text-xs leading-5 sm:text-sm sm:leading-6 text-dark"> { desc } </p>

      </div>

    </div>
  )
}

export default BreadCrumb