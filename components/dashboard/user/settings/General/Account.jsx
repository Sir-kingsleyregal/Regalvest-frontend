import React from 'react'
import { Form, Formik } from "formik";
import * as Yup from 'yup';
import CustomInput from '@/components/FormElements/CustomInput';
import CustomPhoneInput from '@/components/FormElements/CustomPhoneInput';
import CustomPassword from '@/components/FormElements/CustomPassword';
import Button from '@/components/ui/buttons/Button';
import EditIcon from '@/components/icons/EditIcon';

const Account = () => {

    const validationSchema = Yup.object().shape({
        name: Yup.string().required('Name is required'),
        email: Yup.string().email('Invalid email').required('Email is required'),
        phone: Yup.string().required('Phone number is required'),
        password: Yup.string().required('Password is required'),
    });

    return (
        <div className='w-full'>

            <Formik
                initialValues={{
                    name: '',
                    email: '',
                    phone: '',
                    password: '',
                }}
                validationSchema={validationSchema}
                onSubmit={(values, actions) => {

                }}
            >
                {({ values, setFieldValue, errors, touched }) => (

                    <Form autoComplete='off'>

                        <div className="border border-gray-300 p-3 md:p-5 rounded-lg mb-5">

                            <h1 className='text-blue font-semibold mb-3'>General Information</h1>

                            <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Full name*" name="name" type="text" />

                            <CustomPhoneInput className='py-0 h-[45px] rounded-[8px] text-blue font-medium bg-[#F4F6FB]' name="phone" label="Contact information*" />

                            <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Email*" name="email" type="email" />

                            <CustomPassword className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Password*" name="password" />

                            <Button type='submit' className='btn-blue'>
                                <EditIcon className='w-4 h-4' />
                                <span>Edit profile</span>
                            </Button>

                        </div>

                    </Form>
                )}
            </Formik>


        </div>
    )
}

export default Account