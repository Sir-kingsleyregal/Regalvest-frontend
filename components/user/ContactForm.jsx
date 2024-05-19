'use client'
import React, { useState } from 'react'
import { Form, Formik } from 'formik'
import CustomInput from '@/components/FormElements/CustomInput'
import ButtonOne from '@/components/ui/buttons/ButtonOne'
import TextArea from '@/components/FormElements/TextArea'
import { ContactSchema } from '@/utils/schema'

const ContactForm = () => {

    const [loading, setLoading] = useState(false)

    return (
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
    )
}

export default ContactForm