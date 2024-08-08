import GradientBackground from "@/components/GradientBackground";
import ButtonTwo from "@/components/ui/buttons/ButtonTwo";
import BreadCrumb from "@/components/user/BreadCrumb";
import Footer from "@/components/user/Footer";
import Header from "@/components/user/nav/Header";
import Container from "@/containers/Container";
import Image from "next/image";

export default function CareerView() {

    const items = [1, 2, 3];

    const breadcrumbItems = [
        { label: 'Company', href: '#' },
        { label: 'Career', href: '#' },
    ];

    return (
        <>

            <GradientBackground>

                <Header />

                <BreadCrumb items={breadcrumbItems} title="Fuel Your Passion. Embrace Your Craft. Join our amazing team." desc="As a unified team of innovative minds, we stay ahead of the curve, always pushing boundaries. Our mission is driven by a shared vision to create a financial system that empowers everyone globally, championing the democratization of wealth." />

            </GradientBackground>


            <div className="py-16">

                <Container>

                    <div className="max-w-2xl mx-auto text-center space-y-7 mb-10 sm:mb-16 md:mb-20">

                        <div className="flex items-center gap-x-4 justify-center">
                            <div className="border border-black/20 w-24 sm:w-44"></div>
                            <span className="bg-primary rounded-full px-3 py-1.5 uppercase text-[11px] text-white">Current Openings</span>
                        </div>

                        <h3 className="text-xl sm:text-3xl font-semibold text-black lg:text-5xl tracking-tight ">Come help us <span className="text-black/70">build the future. {' '}</span> We can’t wait to meet you.</h3>

                    </div>

                    <Image src='/images/career_hero.svg' width={1000} height={430} alt="Hero Bg" className="w-full object-cover" />

                    <div className="max-w-6xl mx-auto pt-10 sm:pt-14">

                        {items.map((item, index) => (

                            <div key={index} className="flex sm:items-center flex-wrap sm:flex-nowrap justify-between border-b pt-10 pb-5 gap-y-4">

                                <div className="flex flex-col space-y-2 sm:space-y-3">
                                    <div className="flex items-center gap-x-3">
                                        <div className="border text-black/50 rounded-full px-3.5 py-1.5 text-xs">HYBRID</div>
                                        <h2 className="text-xs sm:text-sm text-black/50">Marketing & Communications</h2>
                                    </div>
                                    <h2 className="text-base sm:text-xl font-semibold tracking-tight">Product Marketing Manager</h2>
                                </div>

                                <div className="flex justify-end ml-auto sm:ml-0">
                                    <ButtonTwo className="bg-black">Apply Now</ButtonTwo>
                                </div>

                            </div>

                        ))}

                    </div>

                </Container>

            </div>

            <Footer />

        </>
    )

}