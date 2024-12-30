'use client';
import Accordion from "@/components/Accordion";
import GradientBackground from "@/components/GradientBackground";
import BreadCrumb from "@/components/user/BreadCrumb";
import Footer from "@/components/user/Footer";
import Header from "@/components/user/nav/Header";
import Pagination from "@/components/user/news/Pagination";
import Container from "@/containers/Container";
import { useSelector } from "react-redux";
// import { useState } from "react";

export default function FAQView() {

    // const faqData = [
    //     {
    //         question: "Why Regalvest?",
    //         answer: "At least 1.7 Billion people around the world now live in countries where inflation is outpacing wages most especially in Africa, and over 820 million people —roughly one in ten people on Earth— are going hungry. Women and girls often eat least and last, and make up nearly 60 percent of the world’s hungry population. The World Bank says we are likely seeing the biggest increase in global inequality and poverty since WW2. Extreme wealth and extreme poverty have increased simultaneously for the first time in 25 years. If current trends continue, poverty won’t be eradicated for another 229 years, reveals a new Oxfam report.  And for generations, people have toiled diligently and invested patiently, only to witness their efforts towards wealth creation impeded by high inflation, stagnant growth, and currency devaluation. The wealthiest among us evade these challenges by growing their wealth through global investments opportunities denominated in dollars, spread across various parts of the world, or by engaging in sophisticated asset investments domestically. However, everyday individuals have historically lacked access to such investment opportunities—until now.",
    //     },
    //     {
    //         question: "From Which Countries Can Regalvest Be Accessed?",
    //         answer: "Yes, you can try us for free for 30 days. If you want, we’ll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
    //     },
    //     {
    //         question: "Our Mission",
    //         answer: "Yes, you can try us for free for 30 days. If you want, we’ll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
    //     }
    // ];



    const handleSearchChange = (value) => {
        console.log(value);
    }

    // const statuses = [
    //     { name: 'All Categories', value: 'all' },
    //     { name: 'Cryptocurrency', value: 'cypto' },
    //     { name: 'Investment', value: 'investment' },
    //     { name: 'Savings', value: 'savings' },
    //     { name: 'Webinars', value: 'webinars' }
    // ];
    // const [activeTab, setActiveTab] = useState(statuses[0].value);

    // const handleTabClick = (status) => {
    //     setActiveTab(status);
    // };

    const breadcrumbItems = [
        { label: 'Company', href: '#' },
        { label: 'FAQs', href: '#' },
        { label: 'All Categories', href: '#' },
    ];

    const faqData = useSelector((state) => state.general.faq);

    return (
        <>

            <GradientBackground>

                <Header />

                <BreadCrumb items={breadcrumbItems} title="Frequently asked questions" search={true} onSearchChange={handleSearchChange} />

            </GradientBackground>


            <div className="py-8">

                <Container>

                    {/* <div className="justify-center mx-auto bg-white border border-[#E9ECF6] mb-3 md:mb-0 w-[100%] md:max-w-max p-1.5 rounded-lg">
                        <div className="flex flex-wrap items-center justify-center space-x-1">
                            {statuses.map((status) => (
                                <div
                                    key={status}
                                    className={`cursor-pointer text-[12px] ${activeTab === status.value
                                        ? 'bg-[#E0E5F2] text-primary font-semibold rounded-lg px-2 transition-all duration-300'
                                        : 'bg-white text-black'
                                        } px-2 py-2.5 transition-all duration-300 font-medium tracking-tight`}
                                    onClick={() => handleTabClick(status.value)}
                                >
                                    {status.name.charAt(0).toUpperCase() + status.name.slice(1)}
                                </div>
                            ))}
                        </div>
                    </div> */}

                </Container>

                <div className="shadow  py-10 mt-10">

                    <div className="max-w-4xl mx-auto">

                        <Container>

                            <h2 className='text-lg font-bold lg:text-3xl pb-3 tracking-tight mb-10 text-center'>Frequency asked question</h2>

                            <Accordion data={faqData} />

                            {/* <div className="mt-10">
                                <Pagination />
                            </div> */}

                        </Container>

                    </div>

                </div>

            </div>

            <Footer />

        </>
    )
}