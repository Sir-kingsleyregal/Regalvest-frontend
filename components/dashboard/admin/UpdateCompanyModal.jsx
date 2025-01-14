import { XMarkIcon } from '@heroicons/react/24/outline'

import { Form, Formik } from 'formik';
import * as Yup from 'yup';
import CustomInput from '@/components/FormElements/CustomInput';
import toast from 'react-hot-toast';
import DialogContainer from '@/components/ui/modals/Dialog';;
import { useState } from 'react';
import Spinner from '@/components/loader/Spinner';
import { getErrorMessage } from '@/utils/errorUtils';
import CustomPhoneInput from '@/components/FormElements/CustomPhoneInput';
import adminService from '@/services/adminService';

export default function UpdateCompanyModal({ open, setOpen, fetchData, token, data }) {

    function closeModal() {
        setOpen(false)
    }

    const [loading, setLoading] = useState(false)

    const validationSchema = Yup.object().shape({
        name: Yup.string()
            .required('Name is required')
            .min(2, 'Name must be at least 2 characters')
            .max(50, 'Name must not exceed 50 characters'),

        phone: Yup.string()
            .matches(/^\+?[0-9]{7,15}$/, 'Phone number is not valid')
            .required('Phone number is required'),

        email: Yup.string()
            .email('Invalid email format')
            .required('Email is required'),

        whatsapp: Yup.string()
            .url('Invalid URL format')
            .nullable(),

        facebook: Yup.string()
            .url('Invalid URL format')
            .nullable(),

        twitter: Yup.string()
            .url('Invalid URL format')
            .nullable(),

        linkedin: Yup.string()
            .url('Invalid URL format')
            .nullable(),

        telegram: Yup.string()
            .url('Invalid URL format')
            .nullable(),

        thread: Yup.string()
            .url('Invalid URL format')
            .nullable(),

        instagram: Yup.string()
            .url('Invalid URL format')
            .nullable(),

            youtube: Yup.string()
            .url('Invalid URL format')
            .nullable(),

            tiktok: Yup.string()
            .url('Invalid URL format')
            .nullable(),
    });

    return (
        <>
            <DialogContainer open={open} onClose={closeModal} backdropClick={true} size="large" >

                <div className="bg-blue px-5 py-3 flex items-center justify-between">
                    <h2 className="text-white text-xs sm:text-sm font-semibold">Update Company Data</h2>
                    <XMarkIcon onClick={closeModal} className='w-5 h-5 text-white cursor-pointer' />
                </div>

                <Formik
                    initialValues={{
                        name: data?.name || '',
                        phone: data?.phone || '',
                        email: data?.email || '',
                        whatsapp: data?.whatsapp || '',
                        facebook: data?.facebook || '',
                        twitter: data?.twitter || '',
                        linkedin: data?.linkedin || '',
                        telegram: data?.telegram || '',
                        thread: data?.thread || '',
                        instagram: data?.instagram || '',
                        tiktok: data?.tiktok || '',
                        youtube: data?.youtube || '',
                    }}
                    validationSchema={validationSchema}
                    onSubmit={async (values, actions) => {

                        setLoading(true)

                        try {

                            const filteredValues = Object.fromEntries(
                                Object.entries(values).filter(([_, value]) => value.trim() !== '')
                            );

                            const response = await adminService.updateSettings(filteredValues, token)

                            toast.success(response.message, { duration: 4000 })

                            setOpen(false)
                            await fetchData()

                        } catch (error) {

                            const message = getErrorMessage(error)

                            toast.error(message,);

                        } finally {
                            setLoading(false);
                        }

                    }}
                >
                    {(props) => (
                        <Form autoComplete='off'>

                            <div class=" px-5 md:px-8 py-5">

                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                    <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Name*" name="name" type="text" />

                                    <CustomPhoneInput className='py-0 h-[45px] rounded-[8px] text-blue font-medium bg-[#F4F6FB]' name="phone" label="Contact information*" />

                                    <CustomInput
                                        className="py-2 rounded-lg bg-[#F4F6FB]"
                                        label="Email"
                                        name="email"
                                        type="email"
                                        placeholder="John Bushmil"
                                    />

                                    <CustomInput
                                        className="py-2 rounded-lg bg-[#F4F6FB]"
                                        label="Whatsapp"
                                        name="whatsapp"
                                        type="url"
                                        placeholder="John Bushmil"
                                    />

                                    <CustomInput
                                        className="py-2 rounded-lg bg-[#F4F6FB]"
                                        label="Facebook"
                                        name="facebook"
                                        type="url"
                                        placeholder="John Bushmil"
                                    />

                                    <CustomInput
                                        className="py-2 rounded-lg bg-[#F4F6FB]"
                                        label="X (Twitter)"
                                        name="twitter"
                                        type="url"
                                        placeholder="John Bushmil"
                                    />

                                    <CustomInput
                                        className="py-2 rounded-lg bg-[#F4F6FB]"
                                        label="Threads"
                                        name="thread"
                                        type="url"
                                        placeholder="John Bushmil"
                                    />

                                    <CustomInput
                                        className="py-2 rounded-lg bg-[#F4F6FB]"
                                        label="Telegram"
                                        name="telegram"
                                        type="url"
                                        placeholder="John Bushmil"
                                    />

                                    <CustomInput
                                        className="py-2 rounded-lg bg-[#F4F6FB]"
                                        label="YouTube"
                                        name="youtube"
                                        type="url"
                                        placeholder="John Bushmil"
                                    />

                                    <CustomInput
                                        className="py-2 rounded-lg bg-[#F4F6FB]"
                                        label="TikTok"
                                        name="tiktok"
                                        type="url"
                                        placeholder="John Bushmil"
                                    />

                                    <CustomInput
                                        className="py-2 rounded-lg bg-[#F4F6FB]"
                                        label="Instagram"
                                        name="instagram"
                                        type="url"
                                        placeholder="John Bushmil"
                                    />

                                    <CustomInput
                                        className="py-2 rounded-lg bg-[#F4F6FB]"
                                        label="Linkedin"
                                        name="linkedin"
                                        type="url"
                                        placeholder="John Bushmil"
                                    />

                                </div>

                            </div>

                            <div className="bg-white shadow-2xl shadow-black px-5 md:px-8 py-5">

                                <div className="flex items-center gap-x-4 justify-end">

                                    <button
                                        type="submit"
                                        className="btn px-3 btn-primary text-white rounded-lg text-xs font-medium gap-x-1.5 tracking-tight flex items-center py-2">
                                        {loading && <Spinner size={15} />} Save
                                    </button>

                                </div>

                            </div>

                        </Form>
                    )}
                </Formik>

            </DialogContainer>
        </>
    )
}