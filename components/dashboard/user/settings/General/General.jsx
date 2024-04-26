import React from 'react'
import Account from './Account'
import NextOfKin from './NextOfKin'

const General = () => {
  return (
    <div className="flex items-center gap-5 flex-wrap sm:flex-nowrap">

            <Account />
            
            <NextOfKin />

    </div>
  )
}

export default General