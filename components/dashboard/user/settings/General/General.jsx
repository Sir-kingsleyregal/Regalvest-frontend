import React from 'react'
import Account from './Account'
import KYC from './KYC'
import NextOfKin from './NextOfKin'
import BankDetails from './BankDetails'

const General = ({ user, token, banksList }) => {
  return (
    <div className="space-y-5">

            <Account user={user} token={token} />

            <BankDetails banksList={banksList} token={token} />

            <KYC user={user} token={token} />

            <NextOfKin user={user} token={token} />
        
    </div>
  )
}

export default General