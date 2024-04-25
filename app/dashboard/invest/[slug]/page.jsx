import PreviousPage from '@/components/dashboard/PreviousPage'
import ContainerCard from '@/components/ui/cards/ContainerCard'
import React from 'react'
import data from '@/jsons/investment'
import InvestmentCard from '@/components/dashboard/user/invest/InvestmentCard'
import { EachElement } from '@/utils/Each'

const page = ({ params }) => {

  const { slug } = params

  const filteredInvestment = data.filter(item => item.slug === slug);

  const investment = filteredInvestment.length ? filteredInvestment[0] : null;

  const { name, desc, plans } = investment

  return (
    <>

      <PreviousPage />

      <ContainerCard title={name} desc={desc}>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <EachElement of={plans} render={(item, index) => (

            <InvestmentCard item={item} />

          )} />

        </div>

      </ContainerCard>

    </>
  )
}

export default page