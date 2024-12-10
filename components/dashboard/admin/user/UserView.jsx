import Avatar from '@/components/Avatar'
import CustomInput from '@/components/FormElements/CustomInput'
import CustomPhoneInput from '@/components/FormElements/CustomPhoneInput'
import TextArea from '@/components/FormElements/TextArea'
import { Form, Formik } from 'formik'
import Image from 'next/image'
import React, { useState } from 'react'
import ApproveKYC from './ApproveKYC'

const UserView = ({ user, fetchData }) => {

    const [open, setOpen] = useState(false)

    return (
        <>

            <ApproveKYC open={open} setOpen={setOpen} user={user} fetchData={fetchData} />

            <div className="bg-white p-4 sm:p-5 rounded-lg my-5">

                <div className='sm:mr-16'>

                    <Formik
                        initialValues={{
                            name: user?.name || '',
                            email: user?.email || '',
                            phone: user?.phone || '',

                            kycName: user?.name || '',
                            kycPhone: user?.phone || '',
                            country: user?.kyc?.country || '',
                            city: user?.kyc?.city || '',
                            occupation: user?.kyc?.occupation || '',
                            dob: user?.kyc?.date_of_birth || '',
                            kyc_file_type: user?.kyc?.file_type || '',
                            address: user?.kyc?.address || '',

                            nok_name: user?.nok?.name || '',
                            nok_email: user?.nok?.email || '',
                            nok_phone: user?.nok?.phone || '',
                            nok_country: user?.nok?.country || '',
                            nok_city: user?.nok?.city || '',
                            nok_relationship: user?.nok?.relationship || '',
                            nok_dob: user?.nok?.date_of_birth || '',
                            nok_address: user?.nok?.address || ''

                        }}
                        enableReinitialize={true}
                    >
                        {({ values, setFieldValue, errors, touched }) => (

                            <Form autoComplete='off'>

                                <div className="border border-gray-300 bg-[#FBFBFB] p-3 md:p-5 rounded-lg mb-5">

                                    <div className="flex sm:items-center flex-col sm:flex-row flex-wrap gap-2 justify-between mb-5">

                                        <h1 className='text-blue text-lg font-semibold'>Profile</h1>

                                        {!user?.kyc?.approved && (
                                            <div className="flex justify-end">
                                                <button onClick={() => setOpen(true)} className="btn btn-primary px-4 py-2.5 rounded-lg text-xs flex items-center gap-x-1.5 "> Approve KYC </button>
                                            </div>
                                        )}

                                    </div>

                                    <div className="border-y py-3 mb-7">
                                        {user?.profile_image ? (
                                            <Image
                                                width={500} height={500}
                                                className="inline-block h-[5rem] w-[5rem] rounded-full object-cover"
                                                src={user?.profile_image || ''}
                                                alt="Image Description"
                                            />
                                        ) : (
                                            <Avatar name={user?.name} size='h-[5rem] w-[5rem]' bgColor="bg-blue" textColor="text-white" />
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                        <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Full name*" name="name" type="text" disabled />

                                        <CustomPhoneInput disabled className='py-0 h-[45px] rounded-[8px] text-blue font-medium bg-[#F4F6FB]' name="phone" label="Contact information*" />

                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-1 gap-x-4">

                                        <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Email*" name="email" type="email" disabled />

                                    </div>

                                </div>

                                {user?.kyc && (
                                    <div className="border border-gray-300 p-3 md:p-5 rounded-lg mb-5 w-full ">

                                        <p className="text-xs tracking-tight text-gray-500 mb-5"> <span className="font-semibold text-black">Know Your Customer Information -</span> We collect your information to protect you from fraud as well as to comply with local laws and regulations. </p>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                            <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Full name*" name="kycName" type="text" disabled />

                                            <CustomPhoneInput className='py-0 h-[45px] rounded-[8px] text-blue font-medium bg-[#F4F6FB]' name="kycPhone" label="Contact information*" disabled={true} />

                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                            <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' name="country" label="Country*" type="text" disabled />

                                            <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' name="city" label="City*" type="text" disabled />

                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                            <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Employment Details (Occupation)*" name="occupation" type="text" disabled />

                                            <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Date of Birth*" name="dob" type="date" disabled />

                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                            <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Document Type*" name="kyc_file_type" type="text" disabled />

                                            <div>


                                                <label className="form-label text-xs sm:text-sm mb-1"> Document </label>

                                                <div className="bg-[#F4F6FB] rounded-lg p-5">

                                                    {user?.kyc?.file ? (
                                                        <a
                                                            href={user?.kyc?.file}
                                                            download
                                                            target='_blank'
                                                        >
                                                            <button type='button' className="btn btn-primary px-4 py-2.5 w-full rounded-xl text-xs">
                                                                Download Document
                                                            </button>
                                                        </a>
                                                    ) : (
                                                        <h2 className="text-xs text-center">No File Available</h2>
                                                    )}

                                                </div>

                                            </div>

                                        </div>

                                        <TextArea label="Address Details" placeholder="Type your address..." name="address" className="h-32 rounded-[8px] text-blue font-medium bg-[#F4F6FB]" disabled />

                                    </div>
                                )}

                                {user?.nok && (
                                    <div className="border border-gray-300 p-3 md:p-5 rounded-lg w-full">

                                        <p className="text-xs tracking-tight text-gray-500 mb-5"> <span className="font-semibold text-black">Next Of kin Information -</span> We collect your information to protect you from fraud as well as to comply with local laws and regulations. </p>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                            <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Full name*" name="nok_name" type="text" disabled />

                                            <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Email Address*" name="nok_email" type="email" disabled />

                                            <CustomPhoneInput className='h-[41px] rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Phone Number*" name="nok_phone" disabled={true} />

                                            <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Date of Birth*" name="nok_dob" type="date" disabled />

                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                            <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' name="nok_country" label="Country*" disabled />

                                            <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' name="nok_city" label="City*" disabled />

                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-1 gap-x-4">

                                            <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Relationship*" name="nok_relationship" placeholder="Enter Relationship" type="text" disabled />

                                        </div>

                                        <TextArea label="Address Details" placeholder="Type your address..." name="nok_address" className="h-32 rounded-[8px] text-blue font-medium bg-[#F4F6FB]" disabled />

                                    </div>
                                )}

                            </Form>

                        )}
                    </Formik>


                </div>

            </div>

        </>
    )
}

export default UserView