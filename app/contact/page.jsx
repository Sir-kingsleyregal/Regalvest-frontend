'use client'
import BreadCrumb from '@/components/user/BreadCrumb'
import Footer from '@/components/user/Footer'
import Header from '@/components/user/nav/Header'
import Container from '@/containers/Container'
import React, { useState } from 'react'
import ContactImage from '@/public/images/contact.svg'
import Image from 'next/image'
import { Form, Formik } from 'formik'
import CustomInput from '@/components/FormElements/CustomInput'
import ButtonOne from '@/components/ui/buttons/ButtonOne'
import TextArea from '@/components/FormElements/TextArea'
import { ContactSchema } from '@/utils/schema'

const page = () => {

    const [loading, setLoading] = useState(false)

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

                        <Formik
                            initialValues={{
                                name: '',
                                email: '',
                                message: '',
                                question: '',
                            }}
                            validationSchema={ContactSchema}
                            onSubmit={async (values, actions) => {

                                setLoading(true)

                                setTimeout(() => {
                                    setLoading(false)
                                }, 2000);

                            }}
                        >

                            {(props) => (

                                <Form autoComplete='off'>

                                    <CustomInput label="Name*" name="name" type="text" placeholder="Enter name" />

                                    <CustomInput label="Email*" name="email" type="email" placeholder="Enter email address" />

                                    <TextArea className='h-24' label="Planned business activities*" name="message" placeholder="Compose your message..." />

                                    <TextArea className='h-24' label="Additional information or questions" name="question" placeholder="Compose your message..." />

                                    <ButtonOne
                                        type="submit"
                                        color="btn-blue"
                                        className="mt-8"
                                        loading={loading}
                                        iconColor='text-blue'
                                    >
                                        Submit
                                    </ButtonOne>

                                </Form>

                            )}

                        </Formik>

                    </div>

                </div>

            </Container>

            <Footer />

        </>
    )
}

export default page