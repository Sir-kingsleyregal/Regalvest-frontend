import GradientBackground from '@/components/GradientBackground'
import ButtonTwo from '@/components/ui/buttons/ButtonTwo'
import BreadCrumb from '@/components/user/BreadCrumb'
import ContactForm from '@/components/user/ContactForm'
import Footer from '@/components/user/Footer'
import Header from '@/components/user/nav/Header'
import Container from '@/containers/Container'


export default function ContactView() {

    const breadcrumbItems = [
        { label: 'Company', href: '#' },
        { label: 'Help & Support', href: '/help' },
        { label: 'Contact', href: '#' },
    ];

    return (
        <>

            <GradientBackground>

                <Header />

                <BreadCrumb items={breadcrumbItems} title="Get in touch" desc="Contact us to learn how we can help you succeed at Regalvest" />

            </GradientBackground>

            <Container>

                <div className="my-16 sm:mx-auto lg:max-w-5xl flex flex-col-reverse lg:flex-row gap-10">

                    <div className="lg:w-1/2 flex">

                        <div className="bg-primary rounded-2xl p-10 relative overflow-hidden">

                            <h3 className="text-base text-white sm:text-lg lg:text-xl w-[70%] mb-8">
                                A disruptive fintech ecosystem that aims to make trading, savings, investing, and digital payment more accessible and flexible.
                            </h3>

                            <ButtonTwo className="bg-black">Schedule a free call</ButtonTwo>

                            <div className="absolute right-0 -bottom-10 hidden sm:block">
                                <img src="/images/about_logo.svg" className="w-60 md:w-72 object-cover" alt="About Logo" />
                            </div>

                        </div>

                    </div>

                    <div className="lg:w-1/2 flex">
                        <div className="tracking-tight flex-grow flex flex-col justify-between">
                            <ContactForm />
                        </div>
                    </div>

                </div>


            </Container>

            <Footer />

        </>
    )
}