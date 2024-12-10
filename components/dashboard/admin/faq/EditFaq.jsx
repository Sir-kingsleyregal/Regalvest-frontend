import { XMarkIcon } from '@heroicons/react/24/outline'
import { Form, Formik } from 'formik';
import * as yup from 'yup';
import CustomInput from '@/components/FormElements/CustomInput';
import toast from 'react-hot-toast';
import TextArea from '@/components/FormElements/TextArea';
import DialogContainer from '@/components/ui/modals/Dialog';
import adminService from '../../../../services/adminService';
import Spinner from '../../../loader/Spinner';
import { useState } from 'react';

export default function EditFaq({ open, setOpen, faq, token, fetchData }) {

    function closeModal() {
        setOpen(false)
    }

    const validationSchema = yup.object().shape({
        question: yup.string().required('Question is required'),
        answer: yup.string()
            .required('Answer is required'),
    });

    const [loading, setLoading] = useState(false)

    return (
        <>
            <DialogContainer open={open} onClose={closeModal} backdropClick={true} size="medium" >

                <div className="bg-blue px-5 py-3 flex items-center justify-between">
                    <h2 className="text-white text-xs sm:text-sm font-semibold">Update FAQ </h2>
                    <XMarkIcon onClick={closeModal} className='w-5 h-5 text-white cursor-pointer' />
                </div>

                <Formik
                    initialValues={{
                        id: faq?.id || '',
                        question: faq?.question || '',
                        answer: faq?.answer || '',
                    }}
                    validationSchema={validationSchema}
                    enableReinitialize={true}
                    onSubmit={async (values, actions) => {

                        setLoading(true)

                        try {

                            const response = await adminService.updateFAQ(values, token)

                            toast.success(response.message, { duration: 4000 })

                            setOpen(false)
                            await fetchData()

                        } catch (error) {

                            const message =
                                (error.response && error.response.data && error.response.data.message) ||
                                error.message ||
                                error.toString();

                            toast.error(message,);

                        } finally {
                            setLoading(false);
                        }

                    }}
                >
                    {(props) => (
                        <Form autoComplete='off'>

                            <div class=" px-5 md:px-8 py-5">

                                <CustomInput
                                    className="py-2 rounded-lg bg-[#F4F6FB]"
                                    label="Question"
                                    name="question"
                                    type="text"
                                    placeholder="John Bushmil"
                                />

                                <TextArea className="py-2 rounded-lg bg-[#F4F6FB] h-40" name="answer" label="Answer" />

                            </div>

                            <div className="bg-white shadow-2xl shadow-black px-5 md:px-8 py-5">

                                <div className="flex items-center gap-x-4 justify-end">

                                    <button
                                        type="submit"
                                        className="btn px-3 btn-primary text-white rounded-lg text-xs font-medium gap-x-1.5 tracking-tight flex items-center py-2"
                                    >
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