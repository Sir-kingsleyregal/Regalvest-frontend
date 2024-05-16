import React from 'react'
import { Form, Formik } from "formik";
import * as Yup from 'yup';
import CustomInput from '@/components/FormElements/CustomInput';
import CustomPhoneInput from '@/components/FormElements/CustomPhoneInput';
import CustomPassword from '@/components/FormElements/CustomPassword';
import Button from '@/components/ui/buttons/Button';
import EditIcon from '@/components/icons/EditIcon';
import ProfileImage from './ProfileImage';

const Account = () => {

    const validationSchema = Yup.object().shape({
        name: Yup.string().required('Name is required'),
        email: Yup.string().email('Invalid email').required('Email is required'),
        phone: Yup.string().required('Phone number is required')
    });

    return (
        <div className='w-full'>

            <Formik
                initialValues={{
                    name: '',
                    email: '',
                    phone: '',
                    profileImage: null
                }}
                validationSchema={validationSchema}
                onSubmit={(values, actions) => {
                    console.log(values);
                }}
            >
                {({ values, setFieldValue, errors, touched }) => (

                    <Form autoComplete='off'>

                        <div className="border border-gray-300 bg-[#FBFBFB] p-3 md:p-5 rounded-lg mb-5">

                            <h1 className='text-blue font-semibold mb-3'>Profile</h1>

                            <div className="border-y py-3 mb-7">
                                <ProfileImage setFieldValue={setFieldValue} />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Full name*" name="name" type="text" />

                                <CustomPhoneInput className='py-0 h-[45px] rounded-[8px] text-blue font-medium bg-[#F4F6FB]' name="phone" label="Contact information*" />

                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Email*" name="email" type="email" />

                            </div>

                            <Button type='submit' className='btn-blue mt-5'>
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