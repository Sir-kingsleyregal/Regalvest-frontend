import { XMarkIcon } from '@heroicons/react/24/outline'

import { Form, Formik } from 'formik';
import * as yup from 'yup';
import CustomInput from '@/components/FormElements/CustomInput';
import TextArea from '@/components/FormElements/TextArea';
import toast from 'react-hot-toast';
import DialogContainer from '@/components/ui/modals/Dialog';
import { useState } from 'react';
import Spinner from '@/components/loader/Spinner';
import adminService from '@/services/adminService';
import { getErrorMessage } from '@/utils/errorUtils';
import { uploadFiles } from '@/lib';
import CustomFileInput from '@/components/FormElements/CustomFileInput';
import { getSession } from 'next-auth/react';

export default function EditTestimonial({ open, setOpen, fetchData, testimonialData }) {

    function closeModal() {
        setOpen(false)
    }

    const [loading, setLoading] = useState(false)

    const validationSchema = yup.object().shape({
        name: yup.string().required('Name is required'),
        title: yup.string().required('Title is required'),
        rating: yup.number().min(1).max(5).optional(), 
        testimonial: yup.string().required('Testimonial is required'),
        file: yup.mixed().notRequired().test('fileType', 'Supported file types are .png, .jpg, .jpeg', (value) => {
            if (!value) return true;  
            return value && ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'].includes(value.type);
        }),
    });
    

    return (
        <>
            <DialogContainer open={open} onClose={closeModal} backdropClick={true} size="medium" >

                <div className="bg-blue px-5 py-3 flex items-center justify-between">
                    <h2 className="text-white text-xs sm:text-sm font-semibold">Update Testimonial</h2>
                    <XMarkIcon onClick={closeModal} className='w-5 h-5 text-white cursor-pointer' />
                </div>

                <Formik
                    initialValues={{
                        id: testimonialData?.id || '',
                        name: testimonialData?.name || '',
                        title: testimonialData?.title || '',
                        rating: testimonialData?.rating || '',
                        testimonial: testimonialData?.testimonial || '',
                        file: null,
                    }}
                    validationSchema={validationSchema}
                    onSubmit={async (values, actions) => {

                        setLoading(true)
                        const session = await getSession();

                        try {

                            let cleanImageUrl = null;

                            if (values.file) {
                                cleanImageUrl = await uploadFiles(values.file, session?.user?.accessToken);
                            }

                            const { file, ...filteredValues } = values;

                            const data = {
                                ...filteredValues,
                                ...(cleanImageUrl && { profile_url: cleanImageUrl[0] })
                            };

                            const response = await adminService.UpdateTestimonial(data)

                            toast.success(response.message, { duration: 4000 })

                            setOpen(false)

                            await fetchData()

                        } catch (error) {

                            const message = getErrorMessage(error)

                            toast.error(message,);

                        } finally {
                            setLoading(false);
                        }

                    }}>
                    {({ values, setFieldValue, errors, touched }) => {
                        return (
                            <Form autoComplete='off'>

                                <div class=" px-5 md:px-8 py-5">

                                    <CustomInput
                                        className="py-2 rounded-lg bg-[#F4F6FB]"
                                        label="Name"
                                        name="name"
                                        type="text"
                                        placeholder="Name"
                                    />

                                    <CustomInput
                                        className="py-2 rounded-lg bg-[#F4F6FB]"
                                        label="Title"
                                        name="title"
                                        type="text"
                                        placeholder="Title"
                                    />

                                    <CustomInput
                                        className="py-2 rounded-lg bg-[#F4F6FB]"
                                        label="Ratings"
                                        name="rating"
                                        type="number"
                                        min={1}
                                        max={5}
                                        placeholder="Ratings"
                                    />

                                    <div className="mb-3">
                                        <CustomFileInput
                                            label="Profile"
                                            name="file"
                                            accept=".png, .jpg, .jpeg"
                                            setFieldValue={setFieldValue}
                                            className="py-1.5 rounded-[8px] text-blue font-medium bg-[#F4F6FB]"
                                        />
                                    </div>

                                    <TextArea className="py-2 rounded-lg bg-[#F4F6FB] h-32" name="testimonial" label="Testimonial" />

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
                        )
                    }}
                </Formik>

            </DialogContainer>
        </>
    )
}