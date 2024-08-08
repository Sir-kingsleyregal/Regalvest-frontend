import Accordion from "@/components/Accordion";
import GradientBackground from "@/components/GradientBackground";
import SearchIcon from "@/components/icons/SearchIcon";
import ButtonTwo from "@/components/ui/buttons/ButtonTwo";
import BreadCrumb from "@/components/user/BreadCrumb";
import Footer from "@/components/user/Footer";
import Header from "@/components/user/nav/Header";
import Pagination from "@/components/user/news/Pagination";
import Container from "@/containers/Container";
import Link from "next/link";

export default function HelpView() {

    const faqData = [
        {
            question: "Why Regalvest?",
            answer: "At least 1.7 Billion people around the world now live in countries where inflation is outpacing wages most especially in Africa, and over 820 million people —roughly one in ten people on Earth— are going hungry. Women and girls often eat least and last, and make up nearly 60 percent of the world’s hungry population. The World Bank says we are likely seeing the biggest increase in global inequality and poverty since WW2. Extreme wealth and extreme poverty have increased simultaneously for the first time in 25 years. If current trends continue, poverty won’t be eradicated for another 229 years, reveals a new Oxfam report.  And for generations, people have toiled diligently and invested patiently, only to witness their efforts towards wealth creation impeded by high inflation, stagnant growth, and currency devaluation. The wealthiest among us evade these challenges by growing their wealth through global investments opportunities denominated in dollars, spread across various parts of the world, or by engaging in sophisticated asset investments domestically. However, everyday individuals have historically lacked access to such investment opportunities—until now.",
        },
        {
            question: "From Which Countries Can Regalvest Be Accessed?",
            answer: "Yes, you can try us for free for 30 days. If you want, we’ll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
        },
        {
            question: "Our Mission",
            answer: "Yes, you can try us for free for 30 days. If you want, we’ll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
        }
    ];

    const breadcrumbItems = [
        { label: 'Company', href: '#' },
        { label: 'Help & Support', href: '#' },
    ];

    return (
        <>

            <GradientBackground>

                <Header />

                <BreadCrumb items={breadcrumbItems} title="How can we support you?" desc="Need assistance? We're here to help! Quickly get answers, report issues, and create a ticket. Our typical dispute resolution time is 1-2 hours. If it takes longer, our representative will keep you updated on your ticket's progress." />

            </GradientBackground>

            <div className="py-8">

                <div className="max-w-xl m-auto mb-10">
                    <div className="hidden mx-auto md:block relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pointer-events-none pl-4">
                            <SearchIcon width={16} height={16} color="#000" />
                        </div>
                        <input type="search" className="form-control pl-10" placeholder="How can we help you today?" />
                    </div>
                </div>

                <Container>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

                        <div className="bg-[#F0F8FF] rounded-2xl p-8 pb-16 relative overflow-hidden">

                            <h2 className="text-xl font-semibold tracking-tight mb-3">Join our community</h2>

                            <p className="text-textColor text-xs w-[80%] mb-7">
                                Everything you need to know about getting started on Regalvest
                            </p>

                            <Link href='/dashboard'> <ButtonTwo className='bg-black'>Get Started</ButtonTwo></Link>

                            <div className="absolute -right-28 md:-right-20 top-40">
                                <img src="/images/about_logo.svg" className="w-80 h-full object-cover" alt="About Logo" />
                            </div>

                        </div>

                        <div className="bg-[#F1EBFF] rounded-2xl p-8 pb-16 relative overflow-hidden">

                            <h2 className="text-xl font-semibold tracking-tight mb-3">Contact Us</h2>

                            <p className="text-textColor text-xs w-[80%] mb-7">
                                Get in touch with us
                            </p>

                            <Link href='/contact'><ButtonTwo className='bg-black'>Call support</ButtonTwo></Link>

                            <div className="absolute -right-28 md:-right-20 top-40">
                                <img src="/images/about_logo.svg" className="w-80 h-full object-cover" alt="About Logo" />
                            </div>

                        </div>

                        <div className="bg-[#F0F8FF] rounded-2xl p-8 pb-16 relative overflow-hidden">

                            <h2 className="text-xl font-semibold tracking-tight mb-3">Report an issue</h2>

                            <p className="text-textColor text-xs w-[80%] mb-7">
                                Let us know if you notice anything strange or experience a problem.
                            </p>

                            <Link href='/contact'><ButtonTwo className='bg-black'>Call us now</ButtonTwo></Link>

                            <div className="absolute -right-28 md:-right-20 top-40">
                                <img src="/images/about_logo.svg" className="w-80 h-full object-cover" alt="About Logo" />
                            </div>

                        </div>

                    </div>

                </Container>

                <div className="shadow py-10 mt-20">

                    <div className="max-w-4xl mx-auto">

                        <Container>

                            <h2 className='text-lg font-bold lg:text-3xl pb-3 tracking-tight mb-10 text-center'>Frequency asked question</h2>

                            <Accordion data={faqData} />

                            <div className="mt-10">
                                <Pagination />
                            </div>

                        </Container>

                    </div>

                </div>

            </div>

            <Footer />

        </>
    )
}