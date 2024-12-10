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

export default function EditPlan({ open, setOpen, fetchData, plan }) {

    function closeModal() {
        setOpen(false)
    }

    const [loading, setLoading] = useState(false)

    const validationSchema = yup.object().shape({
        name: yup.string().required('Name is required'),
        description: yup.string().required('Description is required'),
        duration: yup.string().required('Duration is required'),
        roi: yup.string().required('ROI is required'),
    });


    return (
        <>
            <DialogContainer open={open} onClose={closeModal} backdropClick={true} size="medium" >

                <div className="bg-blue px-5 py-3 flex items-center justify-between">
                    <h2 className="text-white text-xs sm:text-sm font-semibold">Add Savings Plan</h2>
                    <XMarkIcon onClick={closeModal} className='w-5 h-5 text-white cursor-pointer' />
                </div>

                <Formik
                    initialValues={{
                        id: plan?.id ||'',
                        name: plan?.name ||'',
                        description: plan?.description ||'',
                        roi: plan?.roi ||'',
                        duration: plan?.duration ||''
                    }}
                    validationSchema={validationSchema}
                    onSubmit={async (values, actions) => {

                        setLoading(true)

                        try {

                            const response = await adminService.updateSavingsPlan(values)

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

                                <CustomInput
                                    className="py-2 rounded-lg bg-[#F4F6FB]"
                                    label="Name"
                                    name="name"
                                    type="text"
                                    placeholder="Plan Name"
                                />

                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                <CustomInput
                                    className="py-2 rounded-lg bg-[#F4F6FB]"
                                    label="ROI %"
                                    name="roi"
                                    type="number"
                                    placeholder=""
                                />

                                <CustomInput
                                    className="py-2 rounded-lg bg-[#F4F6FB]"
                                    label="Duration (months)"
                                    name="duration"
                                    type="number"
                                    placeholder=""
                                />

                                </div>

                                <TextArea className="py-2 rounded-lg bg-[#F4F6FB] h-32" name="description" label="Description" />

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