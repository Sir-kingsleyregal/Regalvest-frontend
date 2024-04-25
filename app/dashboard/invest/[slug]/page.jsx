import PreviousPage from '@/components/dashboard/PreviousPage'
import ContainerCard from '@/components/ui/cards/ContainerCard'
import React from 'react'

const page = ({ params }) => {

  const { slug } = params

  return (
    <>

      <PreviousPage />

      <ContainerCard title={slug}>

      </ContainerCard>

    </>
  )
}

export default page