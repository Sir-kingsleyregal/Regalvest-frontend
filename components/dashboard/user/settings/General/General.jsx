import React from 'react'
import Account from './Account'
import KYC from '../KYC'
import NextOfKin from './NextOfKin'

const General = () => {
  return (
    <div className="space-y-5">

            <Account />

            <KYC />

            <NextOfKin />
        
    </div>
  )
}

export default General