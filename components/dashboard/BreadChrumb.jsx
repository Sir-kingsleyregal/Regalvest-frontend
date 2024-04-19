import React from 'react'

const BreadChrumb = ({ title, desc }) => {
  return (
    <p className="text-xs sm:text-sm tracking-tight text-gray-500"> <span className="font-semibold text-black">{ title }</span> { desc } </p>
  )
}

export default BreadChrumb