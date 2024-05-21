import BreadCrumb from '@/components/user/BreadCrumb'
import Footer from '@/components/user/Footer'
import Header from '@/components/user/nav/Header'
import NewsCard from '@/components/user/news/NewsCard'
import Container from '@/containers/Container'
import React from 'react'
import blogs from '@/jsons/blog'
import { EachElement } from '@/utils/Each'
import Pagination from '@/components/user/news/Pagination'
import NewsCardTwo from '@/components/user/news/NewsCardTwo'

const page = () => {

    const getRandomItems = (items, count) => {
        const shuffled = items.slice().sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    };

    const additionalItems = blogs.length > 1 ? getRandomItems(blogs.slice(1), 2) : [];


    return (
        <>

            <Header />

            <BreadCrumb title="Our main mission is to improve savings and invest" desc="Lorem ipsum dolor sit amet consectetur eget odio tincidunt diam accumsan libero viverra a feugiat libero molestie aenean id scelerisque in integer." />

            <div className="mt-14 mb-5">

                <Container>

                    {/* RECENT POSTS */}
                    <div className="w-full mb-8 border-b pb-10">

                        <h2 className="text-lg mb-5 font-semibold tracking-tight">Recent news posts</h2>

                        <div className="grid md:grid-cols-2 gap-5">

                            {blogs.length > 0 && (
                                <NewsCard item={blogs[0]} />
                            )}

                            <div className="flex flex-col gap-y-4">

                                {additionalItems.map((item, index) => (
                                    <NewsCardTwo key={index} item={item} />
                                ))}

                            </div>

                        </div>

                    </div>

                    {/* ALL POST */}

                    <div className="w-full">

                        <h2 className="text-lg mb-5 font-semibold tracking-tight">All news posts</h2>

                        <div className="grid sm:grid-cols-2 gap-x-5 gap-y-7 lg:grid-cols-3 xl:grid-cols-4 mb-10">

                            <EachElement of={blogs} render={(item, index) => (
                                <NewsCard item={item} />
                            )} />

                        </div>

                        <div className="border-t pt-2">

                            <Pagination />

                        </div>

                    </div>

                </Container>

            </div>

            <Footer />

        </>
    )
}

export default page