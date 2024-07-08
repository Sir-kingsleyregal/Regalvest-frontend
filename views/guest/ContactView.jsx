import BreadCrumb from '@/components/user/BreadCrumb'
import ContactForm from '@/components/user/ContactForm'
import Footer from '@/components/user/Footer'
import Header from '@/components/user/nav/Header'
import Container from '@/containers/Container'
import ContactImage from '@/public/images/contact.svg'
import Image from 'next/image'


export default function ContactView() {
    
    return (
        <>

            <Header />

            <BreadCrumb title="Get in touch" desc="Lorem ipsum dolor sit amet consectetur eget odio tincidunt diam accumsan libero viverra a feugiat libero molestie aenean id scelerisque in integer." />

            <Container>

                <div className="my-16 sm:mx-auto sm:max-w-lg lg:max-w-max flex flex-col-reverse lg:flex-row gap-16">

                    <div className="lg:w-1/2">
                        <Image src={ContactImage} height={660} width={514} className='object-fill' />
                    </div>

                    <div className="lg:w-1/2 tracking-tight">

                        <div className="mb-7">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-blue">Schedule a counsultation</h2>
                            <p className="text-sm md:text-base text-dark pt-3">Book a free, no-obligation consultation with our experts and Discuss your expansion plans and discover how we can help.</p>
                        </div>

                        <ContactForm />

                    </div>

                </div>

            </Container>

            <Footer />

        </>
    )
}