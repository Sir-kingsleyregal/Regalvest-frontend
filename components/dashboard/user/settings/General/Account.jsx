import React, { useState } from 'react'
import { Form, Formik } from "formik";
import * as Yup from 'yup';
import CustomInput from '@/components/FormElements/CustomInput';
import CustomPhoneInput from '@/components/FormElements/CustomPhoneInput';
import Button from '@/components/ui/buttons/Button';
import EditIcon from '@/components/icons/EditIcon';
import ProfileImage from './ProfileImage';
import { getErrorMessage } from '@/utils/errorUtils';
import toast from 'react-hot-toast';
import { uploadFiles } from '@/lib';
import dashboardService from '@/services/dashboardService';
import Spinner from '@/components/loader/Spinner';
import { useSession } from 'next-auth/react';

const Account = ({ user, token }) => {

    const validationSchema = Yup.object().shape({
        name: Yup.string().required('Name is required'),
        email: Yup.string().email('Invalid email').required('Email is required'),
        phone: Yup.string().required('Phone number is required')
    });

    const [loading, setLoading] = useState(false)
    const { data: session, update } = useSession();

    return (
        <div className='w-full'>

            <Formik
                initialValues={{
                    name: user?.name || '',
                    email: user?.email || '',
                    phone: user?.phone || '',
                    profile_image: null
                }}
                validationSchema={validationSchema}
                onSubmit={async (values, actions) => {

                    setLoading(true)

                    try {

                        let cleanImageUrl = null;

                        if (values.profile_image) {
                            cleanImageUrl = await uploadFiles(values.profile_image, token);
                        }

                        const { profile_image, phone, email, ...filteredValues } = values;

                        const data = {
                            ...filteredValues,
                            ...(cleanImageUrl && { profile_image: cleanImageUrl[0] })
                        };

                        const response = await dashboardService.updateProfile(data, token);

                        await update({
                            ...session,
                            user: {
                                ...session.user,
                                ...response.data
                            },
                        });

                        toast.success(response?.message || 'Profile updated successfully');

                    } catch (error) {

                        const message = getErrorMessage(error);
                        toast.error(message || 'An error occurred while updating your profile.');

                    } finally {
                        setLoading(false);
                    }

                }}
            >
                {({ values, setFieldValue, errors, touched }) => (

                    <Form autoComplete='off'>

                        <div className="border border-gray-300 bg-[#FBFBFB] p-3 md:p-5 rounded-lg mb-5">

                            <h1 className='text-blue font-semibold mb-3'>Profile</h1>

                            <div className="border-y py-3 mb-7">
                                <ProfileImage name={user?.name} image_url={user?.profile_image} setFieldValue={setFieldValue} />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Full name*" name="name" type="text" />

                                <CustomPhoneInput disabled={true} className='py-0 h-[45px] rounded-[8px] text-blue font-medium bg-[#F4F6FB]' name="phone" label="Contact information*" />

                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-1 gap-x-4">

                                <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Email*" name="email" type="email" disabled />

                            </div>

                            <Button disabled={loading} type='submit' className='btn-blue mt-5'>
                                {loading ? (
                                    <Spinner className='w-4 h-4' />
                                ) : (
                                    <EditIcon className='w-4 h-4' />
                                )}
                                <span>Edit profile</span>
                            </Button>

                        </div>

                    </Form>
                )}
            </Formik>


        </div >
    )
}

export default Account