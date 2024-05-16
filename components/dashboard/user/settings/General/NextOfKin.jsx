import React from 'react'
import { Form, Formik } from "formik";
import * as Yup from 'yup';
import CustomInput from '@/components/FormElements/CustomInput';
import Button from '@/components/ui/buttons/Button';
import EditIcon from '@/components/icons/EditIcon';
import CustomSelect from '@/components/FormElements/CustomSelect';
import TextArea from '@/components/FormElements/TextArea';
import CustomPhoneInput from '@/components/FormElements/CustomPhoneInput';

const NextOfKin = () => {

    const validationSchema = Yup.object().shape({
        name: Yup.string().required('Full name is required'),
        country: Yup.string().required('Country is required'),
        state: Yup.string().required('State is required'),
        city: Yup.string().required('City is required'),
        email: Yup.string().email('Invalid email address').required('Email is required'),
        phone: Yup.string().matches(/^[0-9]+$/, 'Phone number must be digits only').required('Phone number is required'),
        relationship: Yup.string().required('Relationship is required'),
        dob: Yup.date().required('Date of Birth is required').nullable(),
        address: Yup.string().required('Address Details are required')
    });

    return (
        <div className='w-full'>

            <Formik
                initialValues={{
                    name: '',
                    country: '',
                    state: '',
                    city: '',
                    email: '',
                    phone: '',
                    relationship: '',
                    dob: '',
                    address: ''
                }}
                validationSchema={validationSchema}
                onSubmit={(values, actions) => {

                }}
            >
                {({ values, setFieldValue, errors, touched }) => (

                    <Form autoComplete='off'>

                        <div className="border border-gray-300 p-3 md:p-5 rounded-lg mb-5 w-full">

                            <p className="text-xs tracking-tight text-gray-500 mb-5"> <span className="font-semibold text-black">Next Of kin Information -</span> We collect your information to protect you from fraud as well as to comply with local laws and regulations. </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                <CustomInput className='py-2 rounded-[8px] text-blue bg-[#F4F6FB]' label="Full name*" name="name" type="text" />

                                <CustomSelect className='py-0 h-[45px] rounded-[8px] text-blue bg-[#F4F6FB]' name="country" label="Country*">
                                    <option value="" selected disabled> Select Country </option>
                                </CustomSelect>

                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                <CustomSelect className='py-0 h-[45px] rounded-[8px] text-blue bg-[#F4F6FB]' name="state" label="State*">
                                    <option value="" selected disabled> Select State </option>
                                </CustomSelect>

                                <CustomSelect className='py-0 h-[45px] rounded-[8px] text-blue bg-[#F4F6FB]' name="city" label="City*">
                                    <option value="" selected disabled> Select City </option>
                                </CustomSelect>

                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                <CustomInput className='py-2 rounded-[8px] text-blue bg-[#F4F6FB]' label="Email Address*" name="email" type="email" />

                                <CustomPhoneInput className='h-[41px] rounded-[8px] text-blue bg-[#F4F6FB]' label="Phone Number*" name="phone" />

                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                <CustomInput className='py-2 rounded-[8px] text-blue bg-[#F4F6FB]' label="Relationship*" name="relationship" placeholder="Enter Relationship" type="text" />

                                <CustomInput className='py-2 rounded-[8px] text-blue bg-[#F4F6FB]' label="Date of Birth*" name="dob" type="date" />

                            </div>

                            <TextArea label="Address Details" placeholder="Type your address..." name="address" className="h-32 rounded-[8px] text-blue bg-[#F4F6FB]" />

                            <Button type='submit' className='btn-blue'>
                                <EditIcon className='w-4 h-4' />
                                <span>Submit</span>
                            </Button>

                        </div>

                    </Form>
                )}
            </Formik>

        </div>
    )
}

export default NextOfKin