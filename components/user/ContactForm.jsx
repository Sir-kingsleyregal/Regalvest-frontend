'use client'
import React, { useState } from 'react'
import { Form, Formik } from 'formik'
import CustomInput from '@/components/FormElements/CustomInput'
import ButtonOne from '@/components/ui/buttons/ButtonOne'
import TextArea from '@/components/FormElements/TextArea'
import { ContactSchema } from '@/utils/schema'
import ButtonTwo from '../ui/buttons/ButtonTwo'

const ContactForm = () => {

    const [loading, setLoading] = useState(false)

    return (
        <Formik
            initialValues={{
                name: '',
                email: '',
                message: '',
                phone: '',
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

                    <CustomInput label="Full name*" name="name" type="text" placeholder="Enter your full name" />

                    <CustomInput label="E-mail address*" name="email" type="email" placeholder="Enter email address" />

                    <CustomInput label="Phone*" name="phone" type="tel" placeholder="Enter your phone number" />

                    <TextArea className='h-24' label="Write us a message" name="message" placeholder="Type your message" />

                    <ButtonTwo className='bg-black w-full justify-center py-3'> Send </ButtonTwo>

                </Form>

            )}

        </Formik>
    )
}

export default ContactForm