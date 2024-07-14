import GradientBackground from "@/components/GradientBackground";
import Footer from "@/components/user/Footer";
import Header from "@/components/user/nav/Header";
import Container from "@/containers/Container";
import { EachElement } from "@/utils/Each";
import blogs from '@/jsons/blog'
import NewsCard from "@/components/user/news/NewsCard";
import BreadCrumb from "@/components/user/BreadCrumb";
import Pagination from "@/components/user/news/Pagination";
import NewsCardTwo from "@/components/user/news/NewsCardTwo";

export default function BlogView() {

    const additionalItems = blogs.length > 1 ? blogs.slice(0, 3) : [];

    const breadcrumbItems = [
        { label: 'Company', href: '#' },
        { label: 'Blog', href: '#' },
    ];

    return (

        <>

            <GradientBackground>

                <Header />

                <BreadCrumb items={breadcrumbItems} title='Keep up to date with our articles' desc="Our blog is more than just a collection of articles; it's a boundless realm where ideas, stories, and experiences come to life." />

            </GradientBackground>

            {/* RECENT */}
            <Container>

                <div className="w-full mt-10">

                    <h2 className="text-lg mb-6 font-bold tracking-tight">Recent news posts</h2>

                    <div className="grid md:grid-cols-2 gap-x-8 gap-y-5">

                        <div className="border-b md:border-b-0 pb-8 md:pb-0">
                            {blogs.length > 0 && (
                                <NewsCard className='sm:h-72' item={blogs[0]} />
                            )}
                        </div>

                        <div className="flex flex-col gap-y-4 pt-2">

                            <h2 className="text-lg font-bold tracking-tight">Most Popular</h2>

                            {additionalItems.map((item, index) => (
                                <NewsCardTwo key={index} item={item} />
                            ))}

                        </div>

                    </div>

                </div>

            </Container>

            <div className="mt-16">

                <GradientBackground>

                    <div className="py-8">

                        <Container>

                            {/* WEBINARS */}
                            <div className="mb-5 border-b">

                                <h2 className="text-lg mb-6 font-bold tracking-tight">All news posts</h2>

                                <div className="grid sm:grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-3 xl:grid-cols-4 mb-10">

                                    <EachElement of={blogs} render={(item, index) => (
                                        <NewsCard item={item} />
                                    )} />

                                </div>
                            </div>

                            <Pagination />

                        </Container>

                    </div>

                </GradientBackground>

            </div>

            <Footer />

        </>

    )

}