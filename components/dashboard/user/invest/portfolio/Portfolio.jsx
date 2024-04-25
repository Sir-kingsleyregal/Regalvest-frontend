import Empty from '@/components/dashboard/Empty'
import React from 'react'
import PortfolioCard from './PortfolioCard'
import portfolio from '@/jsons/portfolio'
import { EachElement } from '@/utils/Each'

const Portfolio = () => {
    return (
        <div className="min-h-20 px-1 flex justify-center flex-col">

            {!portfolio.length ? (

                <div className="py-5">
                    <Empty content='Your portfolio will appear here.' />
                </div>

            ) : (

                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-3">

                    <EachElement of={portfolio} render={(item, index) => (
                        <PortfolioCard item={item} />
                    )} />

                </div>

            )}

        </div>
    )
}

export default Portfolio