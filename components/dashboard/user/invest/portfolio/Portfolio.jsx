import Empty from '@/components/dashboard/Empty'
import React, { useEffect, useState } from 'react'
import PortfolioCard from './PortfolioCard'
import portfolio from '@/jsons/portfolio'
import { EachElement } from '@/utils/Each'
import usersService from '@/services/usersService'

const Portfolio = () => {

    const [datas, setData] = useState([])
    const [loading, setLoading] = useState(false)

    const getPortfolio = async () => {
        setLoading(true)
        try {
            const response = await usersService.getInvestment()
            setData(response);
        } catch (error) {

        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getPortfolio();
    }, []);

    console.log(datas);
    

    return (
        <div className="min-h-20 px-1 flex justify-center flex-col">

            {loading ? (

                <div className="flex justify-center items-center h-full">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500">
                    </div>
                </div>

            ) :

                !portfolio.length ? (

                    <div className="py-5">
                        <Empty content='Your portfolio will appear here.' />
                    </div>

                ) : (

                    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-3">

                        <EachElement of={datas} render={(item, index) => (
                            <PortfolioCard item={item} />
                        )} />

                    </div>

                )}

        </div>
    )
}

export default Portfolio